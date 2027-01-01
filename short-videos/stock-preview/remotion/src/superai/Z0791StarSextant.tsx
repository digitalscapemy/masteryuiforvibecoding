import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** sekstan menyelaras bintang dengan ufuk | lengan sapu */
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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

const S0: React.FC = () => {
  const t = useT();
const k = 0.5 + 0.5 * wave(t, 1), a = mix(24, 52, k), X = 760, Y = 330, R1 = 520, p = (d: number, r: number) => [X + Math.cos(d * Math.PI / 180) * r, Y + Math.sin(d * Math.PI / 180) * r], L = (d: number, r0: number, r1: number) => `M${p(d, r0).join(' ')}L${p(d, r1).join(' ')}`, WL = '#dceeff', G = '#ffd27a', ar = mix(-20, -48, k), hit = pulse(k, 1, 0.12);
return <>
  <Bg c={['#1c4f94', '#153f7c', '#0e2c5c']} />{N(49).map((i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#9cc4f5" strokeWidth={i % 5 ? 1 : 2.4} opacity={0.16} />)}{N(28).map((i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#9cc4f5" strokeWidth={i % 5 ? 1 : 2.4} opacity={0.16} />)}
  <path d={`M-20 900${N(25).map((i) => `q20 ${-9 * wave(t, 2, i * 0.13)} 40 0t40 0`).join('')}`} stroke={WL} strokeWidth={4} fill="none" />{N(3).map((j) => <path key={j} d={`M${200 + j * 380} ${945 + j * 36}h${260 - j * 40}`} stroke={WL} strokeWidth={3} strokeDasharray="30 14" strokeDashoffset={-44 * 4 * t} opacity={0.5} />)}
  {(() => { const s = [X + Math.cos(ar * Math.PI / 180) * 800, Y + Math.sin(ar * Math.PI / 180) * 420 + 90]; return <g><path d={`M${X} ${Y}L${s[0]} ${s[1]}`} stroke={G} strokeWidth={4} strokeDasharray="22 14" strokeDashoffset={-36 * 10 * t} /><Gl x={s[0]} y={s[1]} r={150} c={G} o={0.6 + 0.3 * hit} /><path d={`M${s[0]} ${s[1] - 58}L${s[0] + 13} ${s[1] - 13}L${s[0] + 58} ${s[1]}L${s[0] + 13} ${s[1] + 13}L${s[0]} ${s[1] + 58}L${s[0] - 13} ${s[1] + 13}L${s[0] - 58} ${s[1]}L${s[0] - 13} ${s[1] - 13}Z`} fill={G} /><path d={`M${s[0]} ${s[1] + 74}V900`} stroke={WL} strokeWidth={3} strokeDasharray="8 12" opacity={0.6} /><path d={`M${s[0] - 24} 900h48`} stroke={WL} strokeWidth={5} /></g>; })()}
  <path d={`M${p(38, R1 - 46).join(' ')}A${R1 - 46} ${R1 - 46} 0 0 1 ${p(128, R1 - 46).join(' ')}L${p(128, R1 + 30).join(' ')}A${R1 + 30} ${R1 + 30} 0 0 0 ${p(38, R1 + 30).join(' ')}Z`} fill="#2a63ad" stroke={WL} strokeWidth={6} strokeLinejoin="round" />{N(91).map((i) => <path key={i} d={L(38 + i, R1 + 26, R1 + (i % 10 === 0 ? -20 : i % 5 === 0 ? -4 : 8))} stroke={WL} strokeWidth={i % 10 ? 2.4 : 4.5} />)}
  <path d={`${L(40, 30, R1 - 46)}${L(126, 30, R1 - 46)}`} stroke={WL} strokeWidth={6} /><path d={`${L(46, 70, R1 - 46)}${L(120, 70, R1 - 46)}`} stroke={WL} strokeWidth={3.5} opacity={0.8} /><path d={`M${p(43, 270).join(' ')}A270 270 0 0 1 ${p(123, 270).join(' ')}M${p(43, 295).join(' ')}A295 295 0 0 1 ${p(123, 295).join(' ')}`} stroke={WL} strokeWidth={4} fill="none" />{[62, 83, 104].map((d) => { const c = p(d, 382); return <circle key={d} cx={c[0]} cy={c[1]} r={60} fill="none" stroke={WL} strokeWidth={4} />; })}
  <g transform={`rotate(${a + 32} ${X} ${Y})`}><path d={`M${X - 30} ${Y - 30}L${X + R1 + 60} ${Y - 17}V${Y + 17}L${X - 30} ${Y + 30}Z`} fill={G} fillOpacity={0.28} stroke={G} strokeWidth={6} strokeLinejoin="round" /><rect x={X + R1 - 66} y={Y - 42} width={126} height={84} rx={12} fill="#1b4a8c" stroke={G} strokeWidth={6} /><path d={`M${X + R1 - 50} ${Y}H${X + R1 + 44}`} stroke={G} strokeWidth={4} /><circle cx={X + R1 + 92} cy={Y} r={30} fill="none" stroke={G} strokeWidth={6} />{N(8).map((i) => <path key={i} d={`M${X + R1 + 92} ${Y - 30}v-10`} stroke={G} strokeWidth={6} transform={`rotate(${i * 45 + 720 * k} ${X + R1 + 92} ${Y})`} />)}</g>
  <circle cx={X} cy={Y} r={40} fill="#1b4a8c" stroke={WL} strokeWidth={6} /><circle cx={X} cy={Y} r={13} fill={G} /><path d={`M${X - 20} ${Y - 62}L${X + 54} ${Y - 92}L${X + 62} ${Y - 74}L${X - 12} ${Y - 44}Z`} fill="#8fc4ff" fillOpacity={0.5} stroke={WL} strokeWidth={5} /><g transform={`translate(${X - 360} ${Y + 210})`}><rect x={-120} y={-38} width={230} height={76} rx={14} fill="#1b4a8c" stroke={WL} strokeWidth={6} /><rect x={110} y={-27} width={60} height={54} fill="#1b4a8c" stroke={WL} strokeWidth={6} /><path d="M-120 -50H-150V50H-120M-60 -38V38M60 -38V38" stroke={WL} strokeWidth={6} fill="none" /></g><path d={`M${X - 190} ${Y + 210}H${X + 820}`} stroke={WL} strokeWidth={3} strokeDasharray="22 12 5 12" strokeDashoffset={-51 * 6 * t} opacity={0.8} />
  <path d={`M${p(mix(-3, 0, 0), 180).join(' ')}A180 180 0 0 0 ${p(ar * 0.62 + 6, 180).join(' ')}`} stroke={G} strokeWidth={5} fill="none" /><path d={`M${X - 560} ${Y - 180}V${Y + 560}M${X - 575} ${Y - 180}h30M${X - 575} ${Y + 560}h30`} stroke={WL} strokeWidth={3} opacity={0.6} />
</>;
};

export const Z0791StarSextant: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
