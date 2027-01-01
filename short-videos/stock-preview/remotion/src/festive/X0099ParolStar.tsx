import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 960, CY = 470, LC = ['#ff3f8e', '#2fe08a', '#ffd23a', '#36b8ff', '#ff7a2a'];
export const X0099ParolStar: React.FC = () => {
  const t = useT();

  const pt = (r: number, a: number) => [Math.sin(a) * r, -Math.cos(a) * r];
  const Cell: React.FC<{p: number[][]; c: string; k: number}> = ({p, c, k}) => <path d={poly(p)} fill={mix(mix(c, '#2a1030', 0.5), mix(c, '#fff8e0', 0.42), k)} stroke="#fff3cf" strokeWidth={3} strokeLinejoin="round" />;
  const lit = (ring: number, s: number) => 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(TAU * (3 * t * (ring % 2 ? 1 : -1) + s / 5 + ring * 0.16))) ** 1.4, col = (ring: number, s: number) => LC[mod(s * (ring % 2 ? 1 : 4) + ring + Math.floor(mod(t) * 5 + 0.5), 5)];
  return (
    <Svg bg="#0d1236">
      <defs><RG id="b" c={['#4a2f86', '#1f1d55 .45', '#090c26']} y={0.44} r={0.8} /><RG id="g" c={['#ff7ac0 0 .5', '#ffd23a .4 .18', '#ffd23a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{rg(4, 90, (r, i) => <circle key={i} cx={r() * W} cy={r() * 800} r={1 + r() * 2} fill="#fff" opacity={0.2 + 0.6 * (0.5 + 0.5 * wave(t, 2 + (i % 3), r()))} />)}
      <circle cx={CX} cy={CY} r={680} fill="url(#g)" opacity={0.75 + 0.1 * wave(t, 3)} />
      {[[-1, 0], [1, 0.5]].map(([s, p]) => <g key={s} transform={`translate(${s < 0 ? -40 : W + 40} 1000) scale(${-s} 1)`}>{[-78, -60, -42, -24, -6].map((a, i) => <g key={i} transform={`rotate(${a + 2.4 * wave(t, 1, p + i * 0.1)})`}><path d="M0 0C160 -40 340 -30 520 60C340 10 160 10 0 20Z" fill="#0b2b33" />{seq(15).map((k) => <path key={k} d={`M${60 + k * 29} ${-24 + Math.abs(k - 5) * 2}l34 ${64 + k}l-12 -66Z`} fill="#0b2b33" />)}</g>)}</g>)}
      <g transform={`translate(${CX} ${CY})`}>
        {[-1, 1].map((s) => { const [x, y] = pt(400, s * (TAU * 2) / 5), q = 14 * wave(t, 2, s * 0.2); return <g key={s} transform={`translate(${x} ${y}) rotate(${q * 0.5})`}><circle cy={26} r={27} fill={LC[s > 0 ? 0 : 1]} stroke="#fff3cf" strokeWidth={4} />{seq(11).map((i) => <path key={i} d={`M${(i - 5) * 4} 50Q${(i - 5) * 9 + q} 130 ${(i - 5) * 11 + q * 1.6} ${210 - Math.abs(i - 5) * 6}`} stroke={LC[i % 5]} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>; })}
        {seq(40).map((i) => { const a = (i / 40) * TAU, k = 0.5 + 0.5 * wave(t, 4, -i / 10); return <g key={i}><path d={poly([pt(330, a - 0.06), pt(372, a), pt(330, a + 0.06)])} fill={LC[i % 5]} opacity={0.55} /><circle cx={pt(386, a)[0]} cy={pt(386, a)[1]} r={9} fill={mix(LC[i % 5], '#ffffff', k)} /></g>; })}<circle r={334} fill="#1a1236" stroke="#ffd98a" strokeWidth={9} />
        {seq(5).map((s) => { const a = (s / 5) * TAU, h = TAU / 10, m = (u: number, d: number) => { const R0 = pt(400, a), B = pt(160, a + d * h); return [B[0] + (R0[0] - B[0]) * u, B[1] + (R0[1] - B[1]) * u]; }, c0 = (u: number) => pt(160 * Math.cos(h) + (400 - 160 * Math.cos(h)) * u, a); return <g key={s}>{[[0, 0.3], [0.3, 0.55], [0.55, 0.78], [0.78, 1]].map(([u, v], r) => [-1, 1].map((d) => <Cell key={`${r}${d}`} p={[c0(u), m(u, d), m(v, d), c0(v)]} c={col(r + 2, s)} k={lit(r + 2, s + d * 0.25)} />))}</g>; })}
        {seq(10).map((s) => { const a = (s / 10) * TAU, h = TAU / 20; return <React.Fragment key={s}><Cell p={[pt(88, a - h), pt(s % 2 ? 128 : 160 * Math.cos(TAU / 10), a - h), pt(160, a), pt(s % 2 ? 128 : 160 * Math.cos(TAU / 10), a + h), pt(88, a + h)]} c={col(1, s)} k={lit(1, s * 0.5)} /><Cell p={[pt(0, 0), pt(88, a - h), pt(96, a), pt(88, a + h)]} c={col(0, s + 2)} k={lit(0, s * 0.5)} /></React.Fragment>; })}<circle r={24} fill="#fff8e0" stroke="#ffd98a" strokeWidth={5} />
        {seq(5).map((s) => { const [x, y] = pt(418, (s / 5) * TAU); return <circle key={s} cx={x} cy={y} r={15} fill={mix(LC[s], '#ffffff', 0.3 + 0.5 * lit(0, s))} stroke="#fff3cf" strokeWidth={3} />; })}
      </g>
    </Svg>
  );
};
