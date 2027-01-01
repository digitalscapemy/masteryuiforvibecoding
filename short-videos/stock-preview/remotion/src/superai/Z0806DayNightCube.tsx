// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const S = 250, C = [1260, 560], B = 0.46, r = mulberry32(8), ST = rg(40, () => [r() * 200, r() * 110, 0.8 + r() * 1.3]);
const SKY = [['#f7b7a3', '#ffe3b8'], ['#4fa8e8', '#c8ecff'], ['#5b3a86', '#ff8a5c'], ['#0b1238', '#2a3a86']], HIL = [['#c9868f', '#8d5f83', '#5e4674'], ['#8cc98a', '#5aa868', '#37804f'], ['#b2506a', '#7c3863', '#4a2652'], ['#31427f', '#222f66', '#151e4a']];
const Face = ({k, t}) => <g><rect width={200} height={200} fill={`url(#f${k})`} />{k === 3 && ST.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff" opacity={0.5 + 0.5 * wave(t, 1 + (i % 3), i * 0.3)} />)}
  {k === 3 ? <g><circle cx={140} cy={52} r={20} fill="#fdf6d8" /><circle cx={149} cy={46} r={18} fill="#16205a" /></g> : <circle cx={[60, 130, 100][k]} cy={[108, 46, 104][k]} r={[22, 20, 30][k]} fill={['#fff3d0', '#fff6c2', '#ffd36b'][k]} />}
  {k === 1 && [[30, 50], [120, 84]].map((p, i) => <g key={i} transform={`translate(${p[0] + 8 * wave(t, 1, i * 0.5)} ${p[1]})`} fill="#fff"><ellipse rx={24} ry={8} /><circle cx={-6} cy={-6} r={10} /><circle cx={9} cy={-4} r={8} /></g>)}
  <path d="M0 130L40 92L76 128L112 84L160 130L200 104V200H0Z" fill={HIL[k][0]} /><path d="M0 150Q50 118 104 146T200 138V200H0Z" fill={HIL[k][1]} /><path d="M0 176Q60 150 120 170T200 164V200H0Z" fill={HIL[k][2]} />
  {[24, 44, 158, 176].map((x, i) => <path key={i} d={`M${x} ${172 - (i % 2) * 5}l-8 0l8-26l8 26Z`} fill={HIL[k][2]} stroke={HIL[k][1]} strokeWidth={0.6} />)}</g>;
/** kubus dengan siang satu muka dan malam satu muka: kubus berputar. */
export const Z0806DayNightCube: React.FC = () => {
  const t = useT();
  const a = t * TAU + 0.6, sb = Math.sin(B), cb = Math.cos(B), y = 14 * wave(t, 2);
  const pj = (x, yy, z) => { const X = x * Math.cos(a) + z * Math.sin(a), Z = z * Math.cos(a) - x * Math.sin(a); return [C[0] + X, C[1] + y + yy * cb + Z * sb, Z]; };
  const F = rg(4, (k) => { const q = k * TAU / 4, n = [Math.sin(q), Math.cos(q)], u = [Math.cos(q), -Math.sin(q)], nz = n[1] * Math.cos(a) - n[0] * Math.sin(a), nx = n[0] * Math.cos(a) + n[1] * Math.sin(a); const o = pj((n[0] - u[0]) * S, -S, (n[1] - u[1]) * S), p = pj((n[0] + u[0]) * S, -S, (n[1] + u[1]) * S), d = pj((n[0] - u[0]) * S, S, (n[1] - u[1]) * S); return {k, nz, nx, m: [(p[0] - o[0]) / 200, (p[1] - o[1]) / 200, (d[0] - o[0]) / 200, (d[1] - o[1]) / 200, o[0], o[1]]}; }).filter((f) => f.nz > 0.01);
  const T = [[-S, -S], [S, -S], [S, S], [-S, S]].map(([x, z]) => pj(x, -S, z)), G = [[-S, -S], [S, -S], [S, S], [-S, S]].map(([x, z]) => { const p = pj(x * 1.06, S, z * 1.06); return [p[0] + 50, p[1] + 86 - y]; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#e9eef8'], [0.66, '#cfdaf0'], [1, '#aebde0']]} />{SKY.map((s, k) => <LG key={k} id={`f${k}`} s={[[0, s[0]], [0.75, s[1]]]} />)}<LG id="tp" u={[C[0] - 300, 0, C[0] + 300, 0]} s={[[0, '#fff'], [1, '#dfe7fa']]} /><filter id="bl" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation={12} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={1240} cy={960} rx={820} ry={170} fill="#fff" opacity={0.35} />
        <path d={pl(G)} fill="#4a5a94" opacity={0.35} filter="url(#bl)" />
        {F.map((f) => <g key={f.k} transform={`matrix(${f.m.map((v) => v.toFixed(4)).join(' ')})`}><Face k={f.k} t={t} /><rect width={200} height={200} fill={f.nx > 0 ? '#0a1040' : '#fff'} opacity={f.nx > 0 ? 0.3 * f.nx : 0.1} /><rect width={200} height={200} fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.85} /></g>)}
        <path d={pl(T)} fill="url(#tp)" stroke="#fff" strokeWidth={4} />
        {(() => { const c = pj(0, -S, 0), h = 100; return <g><path d={pl(T.map((p) => [c[0] + (p[0] - c[0]) * 0.78, c[1] + (p[1] - c[1]) * 0.78]))} fill="none" stroke="#9db0de" strokeWidth={5} />{rg(24, (i) => { const q = pj(S * 0.66 * Math.cos(i * TAU / 24), -S, S * 0.66 * Math.sin(i * TAU / 24)), on = Math.abs(((i / 24 + t + 0.25) % 1) - 0.5) < 0.06; return <circle key={i} cx={q[0]} cy={q[1]} r={on ? 11 : 6} fill={on ? '#ff8a5c' : '#8397cf'} />; })}<ellipse cx={c[0]} cy={c[1]} rx={50} ry={50 * sb} fill="#8397cf" opacity={0.5} /><circle cx={c[0]} cy={c[1] - 66} r={40} fill="#ffcf70" /><circle cx={c[0] - 12} cy={c[1] - 78} r={14} fill="#fff" opacity={0.7} /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
