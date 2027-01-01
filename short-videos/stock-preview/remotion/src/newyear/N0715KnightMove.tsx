import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const PJ = (x: number, y: number) => { const z = 1 / (1 + y * 0.13); return [960 + (x - 4) * 262 * z, 1130 - y * 128 * z - (1 - z) * 330, z]; };
const Q = (a: number, b: number, c: number, d: number) => `M${[PJ(a, b), PJ(c, b), PJ(c, d), PJ(a, d)].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`;
const SQ = [[2.5, 1.5], [3.5, 3.5], [5.5, 2.5], [4.5, 0.5]];
/** Kuda catur melompat merentas papan catur dengan laluan L, cukilan kayu. */
export const N0715KnightMove: React.FC = () => {
  const t = useT();
  const q = md(t) * 4, a = Math.floor(q), v = ss(0.3, 0.8, q - a), A = SQ[a], B = SQ[(a + 1) % 4], x = A[0] + (B[0] - A[0]) * v, y = A[1] + (B[1] - A[1]) * v, h = Math.sin(Math.PI * v) * 260, p = PJ(x, y), ld = pulse(q - a, 0.84, 0.05);
  return (
    <AbsoluteFill style={{background: '#efe2c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#efe2c4" />{Array.from({length: 34}, (_, i) => <path key={i} d={`M${960 + Math.cos((i / 34) * TAU) * 250} ${260 + Math.sin((i / 34) * TAU) * 250}L${960 + Math.cos((i / 34) * TAU) * (1300)} ${260 + Math.sin((i / 34) * TAU) * 1300}`} stroke="#c9852e" strokeWidth={i % 2 ? 9 : 4} opacity={0.5} />)}<circle cx={960} cy={260} r={220} fill="#c9852e" /><circle cx={960} cy={260} r={190} fill="none" stroke="#efe2c4" strokeWidth={6} strokeDasharray="26 13.8" transform={`rotate(${t * 60} 960 260)`} />
<path d={`M-20 ${PJ(0, 8)[1]}H1940V1100H-20Z`} fill="#231a16" />{Array.from({length: 64}, (_, i) => { const a1 = i % 8, b = Math.floor(i / 8), w = (a1 + b) % 2; return <g key={i}><path d={Q(a1, b, a1 + 1, b + 1)} fill={w ? '#efe2c4' : '#231a16'} stroke="#231a16" strokeWidth={5} />{w ? [0.2, 0.4, 0.6, 0.8].map((k) => { const c = PJ(a1 + 0.1, b + k), d = PJ(a1 + 0.1 + ((i * 7) % 5) * 0.14 + 0.2, b + k); return <path key={k} d={`M${c[0]} ${c[1]}L${d[0]} ${d[1]}`} stroke="#b59a68" strokeWidth={4 * c[2]} />; }) : null}</g>; })}
{SQ.map((s, i) => <path key={i} d={Q(s[0] - 0.5, s[1] - 0.5, s[0] + 0.5, s[1] + 0.5)} fill="#c9852e" opacity={0.45 + 0.35 * pulse(t, i / 4, 0.1)} stroke="#231a16" strokeWidth={5} />)}
{[[0.5, 6.5, 0], [6.5, 6.5, 1], [7.5, 5.5, 0], [1.5, 5.5, 1], [0.5, 4.5, 1]].map(([a1, b, k], i) => { const c = PJ(a1, b); return <g key={i} transform={`translate(${c[0]} ${c[1]}) scale(${c[2] * 1.15})`}><path d="M-64 0Q-60 -26 -34 -34Q-16 -80 -22 -116H22Q16 -80 34 -34Q60 -26 64 0Z" fill={k ? '#efe2c4' : '#231a16'} stroke={k ? '#231a16' : '#efe2c4'} strokeWidth={7} /><circle cy={-146} r={42} fill={k ? '#efe2c4' : '#231a16'} stroke={k ? '#231a16' : '#efe2c4'} strokeWidth={7} /><path d="M-36 -116H36" stroke={k ? '#231a16' : '#efe2c4'} strokeWidth={13} /></g>; })}
<ellipse cx={p[0] + h * 0.14} cy={p[1] + 2} rx={(118 - h * 0.14) * p[2]} ry={(30 - h * 0.04) * p[2]} fill="#231a16" opacity={0.65} />{ld > 0.1 && [-1, 1].map((s) => [0, 1, 2].map((k) => <path key={s + '-' + k} d={`M${p[0] + s * (120 + k * 26) * p[2]} ${p[1] - k * 12}l${s * 34} ${-10 - k * 8}`} stroke="#231a16" strokeWidth={8} strokeLinecap="round" opacity={ld} />))}
<g transform={`translate(${p[0]} ${p[1] - h * p[2]}) scale(${p[2] * 1.5}) rotate(${(0.5 - v) * 14 * Math.sin(Math.PI * v)})`} stroke="#231a16" strokeWidth={7} strokeLinejoin="round"><path d="M-84 0Q-84 -28 -56 -34H56Q84 -28 84 0Q0 14 -84 0Z" fill="#c9852e" /><path d="M-56 -34Q-40 -96 -4 -140Q-40 -126 -66 -120Q-96 -112 -104 -140Q-108 -164 -80 -184Q-60 -220 -46 -236L-50 -276L-16 -250Q60 -240 72 -150Q80 -84 56 -34Z" fill="#efe2c4" /><path d="M-16 -250Q60 -240 72 -150Q80 -84 56 -34H34Q54 -120 20 -180Q4 -220 -16 -250Z" fill="#c9852e" /><circle cx={-46} cy={-196} r={7} fill="#231a16" /><path d="M-96 -142l14 4M-36 -60H40M-30 -48H44" strokeWidth={5} fill="none" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-26 + i * 9} ${-96 - i * 8}l26 -18`} strokeWidth={4} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
