import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** cop bergilir menekan corak grid | tekan, angkat */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const MO = (k: number, c: string) => k ? <g>{N(8).map((i) => <path key={i} d="M0 -14C22 -40 20 -66 0 -84C-20 -66 -22 -40 0 -14Z" fill={c} transform={`rotate(${i * 45})`} />)}<circle r={17} fill={c} /></g> : <g><path d="M0 -84L84 0L0 84L-84 0Z" fill="none" stroke={c} strokeWidth={17} /><path d="M0 -40L40 0L0 40L-40 0Z" fill={c} />{N(4).map((i) => <circle key={i} cx={Math.cos(i * TAU / 4 + TAU / 8) * 74} cy={Math.sin(i * TAU / 4 + TAU / 8) * 74} r={14} fill={c} />)}</g>;
const S0: React.FC = () => {
  const t = (useT() + 0.55) % 1;
const NN = 20, q = Math.min(NN - 0.001, t / 0.84 * NN), n = Math.floor(q), f = q - n, run = t < 0.84, fd = 1 - ss(0.88, 0.985, t), P = (i: number) => { const r = Math.floor(i / 5), c = i % 5; return [210 + (r % 2 ? 4 - c : c) * 212, 160 + r * 240]; }, A = P(n), B = n + 1 < NN ? P(n + 1) : A, m = ss(0.55, 1, f), b = run ? 0 : ss(0.84, 1, t), X = run ? mix(A[0], B[0], m) : mix(P(NN - 1)[0], P(0)[0], b), Y = run ? mix(A[1], B[1], m) : mix(P(NN - 1)[1], P(0)[1], b), pr = run ? trap(f, 0.0, 0.16, 0.3, 0.5) : 0, h = (1 - pr) * 92, C = ['#f0693a', '#2f8f62'];
return <>
  <rect width={W} height={H} fill="#e9dfca" /><path d="M70 -20L1230 -20L1230 1100H70Z" fill="#5a4a2a" opacity={0.16} transform="translate(14 0)" /><path d="M70 -20L1230 -20L1230 1100H70Z" fill="#fdf8ec" />
  {N(NN).map((i) => { const on = i < n || (i === n && f > 0.16) ; if (!on) return null; const p = P(i), k = (Math.floor(i / 5) + (Math.floor(i / 5) % 2 ? 4 - i % 5 : i % 5)) % 2; return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${((i * 37) % 5) - 2})`} opacity={fd}><g transform="translate(5 4)" opacity={0.3}>{MO(k, C[1 - k])}</g>{MO(k, C[k])}</g>; })}
  <g transform={`translate(${X} ${Y})`}><ellipse cx={10 + h * 0.5} cy={14 + h * 0.7} rx={112 + h * 0.2} ry={96 + h * 0.2} fill="#3a2a14" opacity={0.3 - h * 0.0015} /><g transform={`translate(0 ${-h})`}><rect x={-108} y={-96} width={216} height={196} rx={16} fill="#a8703f" /><rect x={-108} y={-112} width={216} height={190} rx={16} fill="#d99a5f" /><path d="M-90 -90H90M-90 -50Q0 -66 90 -44M-90 -6Q0 -26 90 -2M-90 40Q0 20 90 44" stroke="#bd7f48" strokeWidth={5} fill="none" /><ellipse cy={-16} rx={56} ry={44} fill="#8a5630" /><rect x={-34} y={-110} width={68} height={94} rx={26} fill="#a8703f" /><ellipse cy={-108} rx={50} ry={40} fill="#e8b27a" /><ellipse cx={-14} cy={-120} rx={18} ry={10} fill="#f7d3a8" /></g>{pr > 0.9 && N(8).map((i) => <path key={i} d="M0 -124V-146" stroke="#f0693a" strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 45 + 22})`} />)}</g>
  {[[1440, 830, 0], [1700, 830, 1]].map(([x, y, i]) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-106} y={-84} width={226} height={190} rx={18} fill="#3a2a14" opacity={0.25} /><rect x={-112} y={-96} width={224} height={190} rx={18} fill="#3f4650" /><rect x={-92} y={-76} width={184} height={150} rx={10} fill={C[i]} /><path d="M-70 -50Q0 -70 70 -44M-70 -10Q0 -30 70 -4M-70 32Q0 10 70 36" stroke={sh(C[i], -0.25)} strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
  <Gr c="#5a4a2a" o={0.2} n={900} /><Gr c="#fdf8ec" o={0.7} n={700} s={6} />
</>;
};

export const Z0743PatternStamp: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
