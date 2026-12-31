import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon: gel elektroforesis condong dalam kotak UV; jalur DNA bercahaya meluncur turun lorong, muncul di telaga, pudar di hujung. */
const r = mulberry32(363), LN = 10;
const px = (u: number, v: number) => { const y = 170 + v * 790, k = 0.62 + 0.38 * v; return [1120 + (u - 0.5) * 1260 * k - (1 - v) * 0, y]; };
const LAD = [0.02, 0.12, 0.2, 0.3, 0.37, 0.5, 0.58, 0.7, 0.8, 0.9];
const BND = Array.from({length: LN}, (_, l) => (l === 0 || l === LN - 1 ? LAD.map((p, i) => ({p, b: i % 3 === 0 ? 1 : 0.6, c: 0})) : Array.from({length: 4 + Math.floor(r() * 3)}, (_, i) => ({p: (i + r() * 0.8) / 6, b: 0.45 + r() * 0.55, c: l % 3 === 1 ? 1 : l % 3 === 2 ? 2 : 0}))));
const COL = [['#36ff9f', '#d8ffec'], ['#2fe3ff', '#dcfbff'], ['#c8ff3d', '#f8ffdc']];
const BUB = Array.from({length: 50}, () => ({x: r(), p: r(), s: 2 + r() * 5}));

export const D363GelBands: React.FC = () => {
  const t = useT(), Q = (a: number[][]) => 'M' + a.map((p) => { const q = px(p[0], p[1]); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L') + 'Z';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" cx="0.58" cy="0.55" r="0.8"><stop offset="0" stopColor="#161a4f" /><stop offset="0.6" stopColor="#0a0c28" /><stop offset="1" stopColor="#03040f" /></radialGradient><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2f9a" stopOpacity="0.55" /><stop offset="1" stopColor="#5a3fd0" stopOpacity="0.75" /></linearGradient>{COL.map((c, i) => <radialGradient key={i} id={`b${i}`}><stop offset="0" stopColor={c[0]} stopOpacity="0.75" /><stop offset="1" stopColor={c[0]} stopOpacity="0" /></radialGradient>)}<radialGradient id="uv"><stop offset="0" stopColor="#7a4bff" stopOpacity="0.55" /><stop offset="1" stopColor="#7a4bff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" /><ellipse cx={1120} cy={640} rx={1000} ry={620} fill="url(#uv)" opacity={0.7 + 0.12 * wave(t, 2)} />
      {/* tangki */}
      <path d={Q([[-0.1, -0.08], [1.1, -0.08], [1.09, 1.06], [-0.09, 1.06]])} fill="#0d1036" stroke="#8f7bff" strokeWidth={6} strokeLinejoin="round" /><path d={Q([[-0.07, -0.05], [1.07, -0.05], [1.06, 1.03], [-0.06, 1.03]])} fill="none" stroke="#5a49c9" strokeWidth={3} />
      <path d={Q([[0, 0], [1, 0], [1, 0.98], [0, 0.98]])} fill="url(#gl)" stroke="#b5a4ff" strokeWidth={4} strokeLinejoin="round" />
      {/* elektrod */}
      {[[-0.035, '#2fe3ff'], [1.015, '#ff4fa3']].map(([v, c], i) => { const a = px(-0.03, v as number), b = px(1.03, v as number); return <g key={i}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={c as string} strokeWidth={18} opacity={0.2} /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={c as string} strokeWidth={5} /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#fff" strokeWidth={5} strokeDasharray="40 300" strokeDashoffset={(i ? 1 : -1) * t * 340 * 3} /></g>; })}
      {BUB.map((b, i) => { const q = (t * 2 + b.p) % 1, p = px(b.x, i % 2 ? -0.03 : 1.015); return <circle key={i} cx={p[0] + 5 * wave(t, 4, b.p)} cy={p[1] - q * 34} r={b.s * (1 - q)} fill={i % 2 ? '#9ff3ff' : '#ffb0d4'} opacity={0.8} />; })}
      {Array.from({length: LN + 1}, (_, i) => { const a = px(i / LN, 0.06), b = px(i / LN, 0.97); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#b5a4ff" strokeWidth={2} opacity={0.22} />; })}
      {BND.map((L, l) => { const w0 = l / LN + 0.022, w1 = (l + 1) / LN - 0.022; return <g key={l}><path d={Q([[w0, 0.035], [w1, 0.035], [w1, 0.062], [w0, 0.062]])} fill="#07081f" stroke="#b5a4ff" strokeWidth={3} />
        {L.map((b, i) => { const q = (b.p + t) % 1, v = 0.075 + q * 0.885, o = Math.min(1, q * 9) * Math.min(1, (1 - q) * 6) * b.b, th = 0.008 + 0.009 * b.b, c = COL[b.c], m = px((w0 + w1) / 2, v), e = px(w1, v), W2 = e[0] - m[0], a1 = px(w0, v), a2 = px(w1, v), hh = th * 790; return <g key={i} opacity={o}><ellipse cx={m[0]} cy={m[1]} rx={W2 * 1.9} ry={44} fill={`url(#b${b.c})`} /><path d={`M${a1[0]} ${a1[1] - hh * 0.4}Q${m[0]} ${m[1] + hh * 0.9} ${a2[0]} ${a2[1] - hh * 0.4}`} stroke={c[0]} strokeWidth={hh * 1.7} strokeLinecap="round" fill="none" /><path d={`M${a1[0] + 5} ${a1[1] - hh * 0.4}Q${m[0]} ${m[1] + hh * 0.9} ${a2[0] - 5} ${a2[1] - hh * 0.4}`} stroke={c[1]} strokeWidth={hh * 0.65} strokeLinecap="round" fill="none" /></g>; })}</g>; })}
      <path d={Q([[0.02, 0.01], [0.3, 0.01], [0.1, 0.97], [0.01, 0.97]])} fill="#fff" opacity={0.05} />
      {/* penunjuk arus */}
      {[0, 1, 2].map((i) => { const q = (t * 3 + i / 3) % 1; return <path key={i} d={`M250 ${440 + q * 210}l34 34l34 -34`} stroke="#ff4fa3" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(Math.PI * q)} />; })}<g strokeLinecap="round" strokeWidth={10}><path d="M262 370h44" stroke="#2fe3ff" /><path d="M262 770h44M284 748v44" stroke="#ff4fa3" /></g><circle cx={284} cy={370} r={44} fill="none" stroke="#2fe3ff" strokeWidth={5} opacity={0.8} /><circle cx={284} cy={770} r={44} fill="none" stroke="#ff4fa3" strokeWidth={5} opacity={0.8} />
    </svg>
  );
};
void TAU;
