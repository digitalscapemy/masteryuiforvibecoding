import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kelalang bakteria bercahaya berdenyut | goncang, denyut */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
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
const Vg: React.FC<{c?: string; o?: number}> = ({c = '#000000', o = 0.45}) => <><defs><radialGradient id="vgn" cx={0.5} cy={0.5} r={0.75}><stop offset={0.55} stopColor={c} stopOpacity={0} /><stop offset={1} stopColor={c} /></radialGradient></defs><rect width={W} height={H} fill="url(#vgn)" opacity={o} /></>;

const FL = [{x: 380, k: 0, s: 1}, {x: 760, k: 1, s: 1.15}, {x: 1160, k: 2, s: 1}, {x: 1540, k: 0, s: 1.12}], SP = R(9, 200, (r) => ({a: r() * TAU, r: Math.sqrt(r()), y: r(), p: r(), s: 1.5 + r() * 3.5}));
const OUT = ['M-34 -430V-280L-170 -40Q-182 0 -140 0H140Q182 0 170 -40L34 -280V-430', 'M-34 -470V-262A142 142 0 1 0 34 -262V-470', 'M-104 -380V-26Q-104 0 -78 0H78Q104 0 104 -26V-380'], LQ = ['M-118 -132L-166 -42Q-176 -6 -140 -6H140Q176 -6 166 -42L118 -132Z', 'M-136 -142A136 136 0 0 0 136 -142Z', 'M-98 -250V-26Q-98 -6 -78 -6H78Q98 -6 98 -26V-250Z'];
const S0: React.FC = () => {
  const t = useT();
return <>
  <Bg c={['#05101f', '#071a33', '#030812']} />
  {FL.map((f, i) => { const g = 0.45 + 0.4 * wave(t, 2, i * 0.22); return <g key={i}><Gl x={f.x} y={780} r={430} c="#1b8cff" o={g * 0.75} /><ellipse cx={f.x} cy={955} rx={250 * f.s} ry={28} fill="#3aa8ff" opacity={g * 0.4} /></g>; })}
  {[250, 1710].map((x, i) => <g key={i} fill="#02060d"><rect x={x - 9} y={-10} width={18} height={920} /><path d={`M${x - 120} 905h240v24h-240Z`} /></g>)}
  <rect y={926} width={W} height={160} fill="#02060d" /><rect y={926} width={W} height={4} fill="#2a7fd0" opacity={0.5} />
  {FL.map((f, i) => { const g = 0.5 + 0.5 * wave(t, 2, i * 0.22), sl = 7 * wave(t, 4, i * 0.3), top = [-132, -142, -250][f.k], hw = [140, 130, 92][f.k]; return <g key={i} transform={`translate(${f.x} 926) rotate(${1.4 * wave(t, 4, i * 0.3)}) scale(${f.s})`}>
    <defs><clipPath id={`lq${i}`}><path d={LQ[f.k]} /></clipPath><linearGradient id={`lg${i}`} x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor={cm('#1668d8', '#8fe6ff', g)} /><stop offset={1} stopColor={cm('#0a2f86', '#2f8dff', g)} /></linearGradient></defs>
    <path d={LQ[f.k]} fill={`url(#lg${i})`} /><g clipPath={`url(#lq${i})`}>{SP.slice(i * 50, i * 50 + 50).map((s, j) => { const a = s.a + TAU * t * (j % 2 ? 2 : 1); return <circle key={j} cx={Math.cos(a) * s.r * hw} cy={top + 20 + s.y * (-top - 30) + Math.sin(a) * 9} r={s.s} fill="#eaffff" opacity={0.35 + 0.6 * Math.max(0, wave(t, 3, s.p))} />; })}</g>
    <ellipse cx={0} cy={top} rx={[118, 136, 98][f.k]} ry={11} fill="#c9f8ff" opacity={0.5 + 0.4 * g} transform={`rotate(${sl * 0.35} 0 ${top})`} />
    <path d={OUT[f.k]} fill="none" stroke="#02060d" strokeWidth={15} strokeLinejoin="round" /><path d={OUT[f.k]} fill="none" stroke="#4aa9ff" strokeWidth={3} opacity={0.35 + 0.35 * g} strokeLinejoin="round" /><ellipse cx={0} cy={[-430, -470, -380][f.k]} rx={[46, 46, 114][f.k]} ry={9} fill="none" stroke="#02060d" strokeWidth={13} /></g>; })}
  <Vg c="#01030a" o={0.5} />
</>;
};

export const Z0635BioluminFlask: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
