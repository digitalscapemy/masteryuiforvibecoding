import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Dua belas cermin: sektor yang sama dipantulkan; objek bergerak melalui sektor dengan laju bulat. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};

export const P0194KaleidoTees: React.FC = () => {
  const t = useT();
  const Tee = <g><path d="M-40 -60Q0 -46 40 -60Q32 -32 11 -24L5 74L0 92L-5 74L-11 -24Q-32 -32 -40 -60Z" fill="#f0c45a" /><ellipse cy={-60} rx={40} ry={9} fill="#fff0b8" /></g>, Leaf = (c: string) => <g><path d="M0 70Q-44 10 0 -70Q44 10 0 70Z" fill={c} /><path d="M0 64V-54M0 30L-16 12M0 30L16 12M0 0L-16 -18M0 0L16 -18" stroke="#ffffff88" strokeWidth={4} fill="none" /></g>, s = (p: number, k = 1) => Math.sin(TAU * (k * t + p)), dm = dimples(56, t * TAU * 2, 0.4, 70);
  const Sec = <g>{[0, 1, 2, 3].map((i) => { const u = fr(t + i / 4), r = 120 + u * 1150, o = Math.min(1, 6 * u) * Math.min(1, 7 * (1 - u)); return <path key={i} d={`M0 ${-r}L${r * 0.34} ${-r * 0.94}L0 ${-r - 90}Z`} fill={['#1f7a54', '#c9402f', '#e0a83a', '#2f9a6a'][i]} opacity={o} />; })}<g transform={`translate(${40 + 20 * s(0)} ${-250 + 26 * s(0.25)}) rotate(${18 * s(0.1)})`}>{Tee}</g><g transform={`translate(${70 + 30 * s(0.4)} ${-420}) rotate(${360 * t}) scale(0.9)`}>{Leaf('#4fc08a')}</g><g transform={`translate(${44 + 26 * s(0.6)} ${-590 + 30 * s(0.2)})`}><circle r={60} fill="#e0a83a" /><circle r={56} fill="#fbf7ea" /><path d={dm} fill="#8fb5a0" opacity={0.75} /></g><g transform={`translate(${130 + 30 * s(0.7)} ${-760}) rotate(${-360 * t}) scale(1.2)`}>{Leaf('#e0503a')}</g><g transform={`translate(${90 + 40 * s(0.3)} ${-960}) rotate(${150 + 20 * s(0.5)}) scale(1.3)`}>{Tee}</g><g transform={`translate(${40 + 20 * s(0.8)} -1120) scale(1.5)`}>{Leaf('#2f9a6a')}</g>{A(6, (i) => <circle key={i} cx={20 + i * 34} cy={-180 - i * 150 + 22 * s(i * 0.17, 2)} r={10 + i * 3} fill={['#ffe9a0', '#ff8a6a', '#8fe0b5'][i % 3]} />)}<path d={`M0 -330Q${90 + 30 * s(0.2)} -340 ${170} -310M0 -500Q${140} ${-520 + 30 * s(0.5)} ${250} -480M0 -860Q${220} ${-880 + 30 * s(0.9)} 430 -810`} stroke="#f0c45a" strokeWidth={8} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#0f3f30'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" u={[960, 540, 1100]} c={['#2f8a64', '#14543e', '#08281e']} /><RG id="v" u={[960, 540, 1150]} c={['#00000000', '#00000000', '#04180fcc']} o={[0, 0.5, 1]} /><clipPath id="k"><path d="M0 0L0 -1300L350 -1300Z" /></clipPath><g id="sc" clipPath="url(#k)">{Sec}</g></defs><rect width={W} height={H} fill="url(#b)" /><g transform={`translate(960 540) rotate(${t * 30})`}>{A(12, (i) => <g key={i} transform={`rotate(${i * 30})`}><use href="#sc" /><use href="#sc" transform="scale(-1 1)" /></g>)}{A(12, (i) => <path key={i} d="M0 -30Q-34 -90 0 -158Q34 -90 0 -30Z" fill={i % 2 ? '#e0503a' : '#f0c45a'} transform={`rotate(${i * 30 - t * 90})`} />)}<circle r={64} fill="#14543e" /><circle r={56} fill="#fbf7ea" /><path d={dm} fill="#8fb5a0" opacity={0.8} /></g><rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
