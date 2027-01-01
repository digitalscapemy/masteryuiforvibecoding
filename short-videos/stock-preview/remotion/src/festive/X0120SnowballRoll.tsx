import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

export const X0120SnowballRoll: React.FC = () => {
  const t = useT();

  const A = 0.46, sl = Math.tan(A * 0.62), th = Math.atan(sl), g = (x: number) => 430 + x * sl;
  const lanes = [0, 0.5].map((p) => { const q = mod(t + p), e = q ** 1.25, x = -160 + e * (W + 620), r = 30 + 250 * e ** 1.1, rot = (x / Math.max(40, r * 0.9)) * 57.3 * 0.9; return {x, r, rot, q, e}; });
  const it = [[0.5, 0.2, 0], [0.62, 1.4, 1], [0.7, 2.6, 2], [0.56, 3.7, 3], [0.74, 4.8, 0], [0.4, 5.6, 1]] as [number, number, number][];
  const tree = (x: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${g(x) + 6}) scale(${s})`}><path d="M0 -210L64 -84H34L90 0H-90L-34 -84H-64Z" fill="#2f6fa5" /><path d="M0 -210L64 -84H34L90 0H0Z" fill="#245a8c" /><path d="M0 -210L40 -130L16 -142L0 -128L-18 -144L-40 -130Z" fill="#fff" /><rect x={-10} y={0} width={20} height={26} fill="#5c4a4a" /></g>;
  return (
    <Svg bg="#8fd0ee">
      <defs><LG id="s" c={['#5fb4e2', '#b9e2f3']} /><RG id="sb" c={['#ffffff', '#e9f3fb .6', '#a9c8e4']} x={0.35} y={0.3} r={0.82} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1560} cy={210} r={86} fill="#ffe08a" />{[[0.1, 150, 1], [0.6, 300, 0.7]].map(([p, y, s], i) => <g key={i} transform={`translate(${W + 300 - mod(p + t) * (W + 600)} ${y}) scale(${s})`} fill="#fff" opacity={0.85}><rect x={-120} y={-20} width={240} height={44} rx={22} /><circle cx={-30} cy={-24} r={44} /><circle cx={42} cy={-16} r={32} /></g>)}
      <path d="M0 760L420 320L760 700L1100 420L1500 800L1920 560V1080H0Z" fill="#7cbce0" /><path d="M420 320L330 414L390 396L430 440L480 392L526 440ZM1100 420L1030 478L1080 468L1110 500L1150 462L1196 511Z" fill="#fff" /><path d="M0 860L500 600L1000 900L1500 760L1920 900V1080H0Z" fill="#a5d3ea" />
      {[[60, 0.8], [360, 1], [820, 0.7], [1240, 1.05], [1700, 0.9]].map(([x, s], i) => tree(x, s, i))}
      <path d={`M-20 ${g(-20)}L1940 ${g(1940)}V1100H-20Z`} fill="#f4f9fd" /><path d={`M-20 ${g(-20) + 60}L1940 ${g(1940) + 60}V1100H-20Z`} fill="#dcebf7" /><path d={`M-20 ${g(-20) + 200}L1940 ${g(1940) + 200}V1100H-20Z`} fill="#c6ddef" />
      {lanes.map((b, k) => <g key={k}>
        <path d={poly([[-200, g(-200) + 3], [b.x, g(b.x) + 3], [b.x, g(b.x) + 10 + b.r * 0.16], [-200, g(-200) + 6]])} fill="#b9d3ea" opacity={Math.min(1, (1 - b.q) * 6)} />
        {rg(k + 4, 22, (r, i) => { const p = mod(r() + t * 9), s = b.r * 0.16; return <circle key={i} cx={b.x - b.r * (0.4 + p * 1.5) * (0.6 + r() * 0.6)} cy={g(b.x) - b.r * 0.9 * p * r() * 1.7 - p * b.r * 0.5 + b.r * p * p * 0.9} r={s * (0.3 + r() * 0.8) * (1 - p * 0.6)} fill={i % 3 ? '#fff' : '#cfe2f2'} opacity={1 - p} />; })}
        <g transform={`translate(${b.x + Math.sin(th) * b.r} ${g(b.x) - Math.cos(th) * b.r + 8})`}><g transform={`rotate(${b.rot})`}>
          {it.map(([d, a, ty], i) => { const ap = ss(0.14 + i * 0.1, 0.2 + i * 0.1, b.q), s = (b.r / 150) * ap; return ap > 0 && <g key={i} transform={`rotate(${a * 57.3}) translate(${b.r * (0.88 + d * 0.12)} 0) scale(${s}) rotate(90)`}>{ty === 0 ? <path d="M0 20V-64M0 -26L26 -56M0 -14L-24 -40" stroke="#7a5038" strokeWidth={11} strokeLinecap="round" fill="none" /> : ty === 1 ? <><path d="M-46 8C-46 -40 46 -40 46 8Z" fill="#e5484a" /><rect x={-54} y={0} width={108} height={22} rx={11} fill="#fff6e6" /><circle cy={-38} r={15} fill="#fff6e6" /></> : ty === 2 ? <><path d="M0 -70L34 -14H-34Z" fill="#2f9a7a" /><path d="M0 -40L44 22H-44Z" fill="#3fb08f" /></> : <><path d="M-10 20L-4 -66" stroke="#f2a03a" strokeWidth={13} strokeLinecap="round" /><path d="M-4 -66l-14 -20M-4 -66l12 -22" stroke="#4fa35a" strokeWidth={8} strokeLinecap="round" /></>}</g>; })}</g>
          <circle r={b.r} fill="url(#sb)" /><g transform={`rotate(${b.rot})`}>{rg(k + 11, 13, (r, i) => { const a = r() * TAU, d = Math.sqrt(r()) * b.r * 0.8; return i % 3 === 0 ? <path key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${r() * 360}) scale(${b.r / 170})`} d="M-22 0Q0 -18 22 0Q0 18 -22 0Z" fill={['#e0813a', '#c9a03a'][i % 2]} opacity={ss(0.2, 0.4, b.q)} /> : <path key={i} d={`M${Math.cos(a) * d - b.r * 0.12} ${Math.sin(a) * d}q${b.r * 0.12} ${-b.r * 0.1} ${b.r * 0.24} 0`} stroke="#a9c8e4" strokeWidth={b.r * 0.045} fill="none" strokeLinecap="round" />; })}</g></g></g>)}
      <Snow t={t} n={70} s={4} r={[3, 7]} />
    </Svg>
  );
};
