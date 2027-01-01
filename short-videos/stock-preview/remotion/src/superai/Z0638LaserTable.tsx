import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** sinar laser melantun cermin pada meja optik berlubang | denyut foton */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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
const Vg: React.FC<{c?: string; o?: number}> = ({c = '#000000', o = 0.45}) => <><defs><radialGradient id="vgn" cx={0.5} cy={0.5} r={0.75}><stop offset={0.55} stopColor={c} stopOpacity={0} /><stop offset={1} stopColor={c} /></radialGradient></defs><rect width={W} height={H} fill="url(#vgn)" opacity={o} /></>;

const PT = [[150, 860], [560, 860], [560, 300], [1060, 300], [1060, 700], [1500, 700], [1500, 260], [1790, 260]], P2 = [[560, 860], [1060, 860], [1060, 700]], seg = (P: number[][]) => { const L = P.slice(1).map((b, i) => Math.hypot(b[0] - P[i][0], b[1] - P[i][1])), T = L.reduce((a, b) => a + b, 0); return (u: number) => { let s = u * T; for (let i = 0; i < L.length; i++) { if (s <= L[i]) return [mix(P[i][0], P[i + 1][0], s / L[i]), mix(P[i][1], P[i + 1][1], s / L[i])]; s -= L[i]; } return P[P.length - 1]; }; }, f1 = seg(PT), f2 = seg(P2);
const S0: React.FC = () => {
  const t = useT();
const holes = N(28).flatMap((j) => N(48).map((i) => `M${i * 40 + 20} ${j * 40 + 12}h.1`)).join('');
const mir = (x: number, y: number, a: number, i: number) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-52} y={2} width={116} height={70} rx={12} fill="#000" opacity={0.3} transform="translate(8 12)" /><rect x={-58} y={4} width={116} height={64} rx={12} fill="#39434e" /><circle cx={-38} cy={50} r={8} fill="#c9a24a" /><circle cx={38} cy={50} r={8} fill="#c9a24a" /><rect x={-62} y={-10} width={124} height={20} rx={5} fill="#dcecf5" /><rect x={-62} y={-10} width={124} height={7} rx={3} fill="#fff" /></g>;
const beam = (P: number[][], o = 1) => <g opacity={o}><path d={pl(P, false)} stroke="#2bff7a" strokeWidth={26} fill="none" opacity={0.16} strokeLinejoin="round" /><path d={pl(P, false)} stroke="#35ff85" strokeWidth={9} fill="none" opacity={0.75} /><path d={pl(P, false)} stroke="#eafff1" strokeWidth={3} fill="none" /></g>;
return <>
  <Bg c={['#8d98a3', '#6d7883', '#525c67']} a={1} /><path d={holes} stroke="#262d35" strokeWidth={13} strokeLinecap="round" /><path d={holes} stroke="#a9b4bf" strokeWidth={4} strokeLinecap="round" transform="translate(4 5)" opacity={0.5} />
  {beam(PT)}{beam(P2, 0.7)}
  {mir(560, 300, -45, 0)}{mir(1060, 300, 45, 1)}{mir(1500, 700, 135, 2)}{mir(1500, 260, -45, 3)}{mir(1060, 860, 135, 4)}
  <g transform="translate(560 860)"><rect x={-46} y={-40} width={100} height={100} rx={8} fill="#000" opacity={0.25} /><rect x={-50} y={-50} width={100} height={100} rx={8} fill="#bfeaf5" opacity={0.75} stroke="#fff" strokeWidth={5} /><path d="M-50 50L50 -50" stroke="#fff" strokeWidth={6} /></g>
  <g transform="translate(1060 700)"><rect x={-50} y={-50} width={100} height={100} rx={8} fill="#bfeaf5" opacity={0.75} stroke="#fff" strokeWidth={5} /><path d="M-50 -50L50 50" stroke="#fff" strokeWidth={6} /></g>
  {[[800, 300], [1290, 700]].map(([x, y], i) => <g key={i}><rect x={x - 30} y={y - 90} width={74} height={180} rx={14} fill="#000" opacity={0.25} /><rect x={x - 34} y={y - 88} width={68} height={176} rx={14} fill="#2e3842" /><ellipse cx={x} cy={y} rx={19 + i * 2} ry={74} fill="#cdf3ff" opacity={0.9} stroke="#fff" strokeWidth={4} /></g>)}
  <g><rect x={-30} y={776} width={250} height={190} rx={18} fill="#000" opacity={0.3} /><rect x={-40} y={764} width={250} height={190} rx={18} fill="#e0583f" /><rect x={-40} y={764} width={250} height={60} rx={18} fill="#f27a5f" />{N(5).map((i) => <rect key={i} x={20 + i * 30} y={868} width={12} height={66} rx={6} fill="#a93a26" />)}<rect x={196} y={834} width={34} height={52} rx={8} fill="#2e3842" /></g>
  <g><rect x={1766} y={186} width={180} height={170} rx={18} fill="#000" opacity={0.3} /><rect x={1756} y={174} width={200} height={172} rx={18} fill="#2f6fb0" /><rect x={1744} y={224} width={30} height={72} rx={10} fill="#1b2a3a" /><Gl x={1752} y={260} r={130} c="#7dffad" o={0.5 + 0.4 * wave(t, 8)} />{N(5).map((i) => <rect key={i} x={1800 + i * 24} y={320 - 30 - 60 * Math.abs(wave(t, 2, i * 0.13))} width={14} height={30 + 60 * Math.abs(wave(t, 2, i * 0.13))} rx={4} fill="#9be8ff" />)}</g>
  {N(16).map((i) => { const q = f1(mod(t * 2 + i / 16)); return <g key={i}><Gl x={q[0]} y={q[1]} r={46} c="#b8ffd0" /><circle cx={q[0]} cy={q[1]} r={8} fill="#fff" /></g>; })}{N(5).map((i) => { const q = f2(mod(t * 4 + i / 5)); return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill="#fff" />; })}
  <Vg o={0.35} />
</>;
};

export const Z0638LaserTable: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
