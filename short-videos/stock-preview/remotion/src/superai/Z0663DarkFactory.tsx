import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** kilang gelap tanpa lampu, garis penghantar bercahaya | produk bergerak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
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

const Nn: React.FC<{d: string; c: string; w?: number; f?: string}> = ({d, c, w = 6, f = 'none'}) => <><path d={d} stroke={c} strokeWidth={w * 4.4} fill="none" opacity={0.1} strokeLinejoin="round" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={w * 2.2} fill="none" opacity={0.25} strokeLinejoin="round" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={w} fill={f} strokeLinejoin="round" strokeLinecap="round" /><path d={d} stroke="#fff" strokeWidth={w * 0.34} fill="none" opacity={0.85} strokeLinejoin="round" strokeLinecap="round" /></>;
const S0: React.FC = () => {
  const t = useT();
const SP = 420, off = SP * 4 * t, k = mod(t * 4);
return <>
  <Bg c={['#0a0716', '#120a26', '#07040f']} /><Gl x={960} y={820} r={900} ry={260} c="#ff2fa8" o={0.28} />
  {N(9).map((i) => <path key={i} d={`M${120 + i * 210} 0V${150 + (i % 3) * 50}h60V0`} stroke="#2b1c52" strokeWidth={6} fill="none" />)}<Nn d="M-20 90H1940" c="#5a3bff" w={4} />
  <Nn d="M-20 800H1940M-20 860H1940" c="#25e6ff" /><path d="M0 830H1920" stroke="#25e6ff" strokeWidth={8} strokeDasharray="40 30" strokeDashoffset={-off} opacity={0.5} />{N(13).map((i) => <g key={i} transform={`translate(${60 + i * 150} 830) rotate(${360 * 8 * t})`}><Nn d="M-17 0A17 17 0 1 0 17 0A17 17 0 1 0 -17 0M-9 0H9" c="#25e6ff" w={3} /></g>)}
  {N(8).map((i) => { const x = i * SP - SP * 2 + mod(off, SP) + 60, sg = (x > 530 ? 1 : 0) + (x > 950 ? 1 : 0) + (x > 1370 ? 1 : 0); return <g key={i} transform={`translate(${x} 796)`}><Nn d="M-76 0V-86H76V0Z" c="#ffcf3d" w={5} />{sg > 0 && <Nn d="M-50 -86V-128H50V-86" c="#ff8a3d" w={5} />}{sg > 1 && <Nn d="M-24 -128A24 24 0 0 1 24 -128" c="#4dffb0" w={5} />}{sg > 2 && <Nn d="M-40 -44l20 20l44 -42" c="#4dffb0" w={6} />}</g>; })}
  {[[510, 0, '#ff3fb4'], [930, 0, '#ff3fb4'], [1350, 0, '#ff3fb4']].map(([bx, o, c], i) => { const q = mod(k + +o), dn = pulse(q, 0.12, 0.13), B = [+bx + 190, 420 - 210], a1 = -0.9 - 0.25 * dn + 0.1 * wave(t, 4, i * 0.3), E = [B[0] - 150 * Math.cos(a1) * -1 * -1, B[1] - 150 * Math.sin(a1) * 0.4 + 60], T = [+bx + 20 - 40 * (1 - dn) + (mod(q - 0.12 + 0.5) - 0.5) * 420 * dn, 560 + 84 * dn]; return <g key={i}><Nn d={`M${B[0] - 50} 92V150H${B[0] + 50}V92M${B[0]} 150V${B[1]}`} c={c as string} /><Nn d={`M${B[0]} ${B[1]}L${E[0]} ${E[1] + 60}L${T[0]} ${T[1]}`} c={c as string} w={8} />{[B, [E[0], E[1] + 60]].map((p, j) => <Nn key={j} d={`M${p[0] - 24} ${p[1]}a24 24 0 1 0 48 0a24 24 0 1 0 -48 0`} c="#b06bff" f="#120a26" w={5} />)}<Nn d={`M${T[0]} ${T[1]}V${T[1] + 30}M${T[0] - 34} ${T[1] + 66}V${T[1] + 30}H${T[0] + 34}V${T[1] + 66}`} c={c as string} w={6} />{N(7).map((j) => { const u = mod(q * 1.0 + j / 7), g = dn; return <path key={j} d={`M${T[0] + Math.cos(j * 0.9 + 0.3) * 40 * u} ${T[1] + 76 - Math.sin(j * 0.9 + 0.3) * 60 * u}l${Math.cos(j * 0.9) * 16} ${-Math.sin(j * 0.9) * 16}`} stroke="#fff3b0" strokeWidth={4} strokeLinecap="round" opacity={g * (1 - u)} />; })}<Gl x={T[0]} y={T[1] + 74} r={130} c="#fff0a0" o={dn * 0.8} /></g>; })}
  <path d="M0 960H1920" stroke="#2b1c52" strokeWidth={6} />{N(20).map((i) => <path key={i} d={`M${960 + (i - 9.5) * 70} 960L${960 + (i - 9.5) * 210} 1090`} stroke="#2b1c52" strokeWidth={4} />)}
</>;
};

export const Z0663DarkFactory: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
