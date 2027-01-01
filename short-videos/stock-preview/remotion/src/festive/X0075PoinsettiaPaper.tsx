import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const PT = (L: number, w: number) => `M0 0C${w * 0.5} ${-L * 0.18} ${w * 1.1} ${-L * 0.42} ${w * 0.72} ${-L * 0.66}C${w * 0.5} ${-L * 0.8} ${w * 0.2} ${-L * 0.9} 0 ${-L}C${-w * 0.2} ${-L * 0.9} ${-w * 0.5} ${-L * 0.8} ${-w * 0.72} ${-L * 0.66}C${-w * 1.1} ${-L * 0.42} ${-w * 0.5} ${-L * 0.18} 0 0Z`;
const RI = [{n: 7, L: 520, w: 128, c: '#0f5a4a', d: '#0a3f36', o: 12, k: 0}, {n: 7, L: 430, w: 120, c: '#9c1526', d: '#6b0c1a', o: 38, k: 1}, {n: 7, L: 350, w: 106, c: '#bf1f30', d: '#860f20', o: 13, k: 2}, {n: 6, L: 264, w: 86, c: '#dc3340', d: '#a11a2b', o: 30, k: 3}, {n: 5, L: 176, w: 64, c: '#f0575a', d: '#bc2a3a', o: 6, k: 4}];
const Flower: React.FC<{t: number; p: number}> = ({t, p}) => <g>{RI.map((q) => { const b = 1 - hold(mod(t + p), 0.3 + (4 - q.k) * 0.03, 0.44 + (4 - q.k) * 0.03, 0.56 + q.k * 0.035, 0.74 + q.k * 0.035), s = 0.16 + 0.84 * b; return <g key={q.k}>{seq(q.n).map((i) => { const a = q.o + (i * 360) / q.n + (1 - b) * 70, sx = (0.35 + 0.65 * b); return <g key={i} transform={`rotate(${a + 1.2 * wave(t, 1, i / q.n)}) scale(${sx * s} ${s})`}><path d={PT(q.L, q.w)} fill="#02100e" opacity={0.3} transform="translate(8 12)" /><path d={PT(q.L, q.w)} fill={q.c} /><path d={`M0 0C${-q.w * 0.5} ${-q.L * 0.18} ${-q.w * 1.1} ${-q.L * 0.42} ${-q.w * 0.72} ${-q.L * 0.66}C${-q.w * 0.5} ${-q.L * 0.8} ${-q.w * 0.2} ${-q.L * 0.9} 0 ${-q.L}Z`} fill={q.d} opacity={0.5} /><path d={`M0 ${-q.L * 0.1}V${-q.L * 0.92}M0 ${-q.L * 0.3}L${q.w * 0.5} ${-q.L * 0.5}M0 ${-q.L * 0.3}L${-q.w * 0.5} ${-q.L * 0.5}M0 ${-q.L * 0.52}L${q.w * 0.38} ${-q.L * 0.68}M0 ${-q.L * 0.52}L${-q.w * 0.38} ${-q.L * 0.68}`} stroke={mix(q.c, '#ffffff', 0.25)} strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" /></g>; })}</g>; })}
  {seq(11).map((i) => { const a = i * 2.4, R = 9 + Math.sqrt(i) * 13; return <g key={i} transform={`translate(${Math.cos(a) * R} ${Math.sin(a) * R}) scale(${1 + 0.08 * wave(t, 2, i * 0.17)})`}><circle cx={3} cy={5} r={14} fill="#02100e" opacity={0.35} /><circle r={14} fill={i % 3 ? '#f2b93a' : '#8fae3a'} /><circle cx={-4} cy={-4} r={5} fill="#fff3c0" opacity={0.8} /></g>; })}</g>;
export const X0075PoinsettiaPaper: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#0b2f33">
      <defs><RG id="b" c={['#1f6063', '#0f3d41 .5', '#071f23']} x={0.68} y={0.5} r={0.8} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(7).map((i) => <circle key={i} cx={1330} cy={560} r={300 + i * 150} fill="none" stroke="#2f7a7c" strokeWidth={2} opacity={0.22} />)}
      {[[250, 150, -30, 0.5], [120, 960, 40, 0.62], [640, 1010, 110, 0.4]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 1, i / 3)}) scale(${s})`} opacity={0.5}>{[-44, 0, 44].map((q) => <path key={q} transform={`rotate(${q})`} d={PT(330, 70)} fill="#1a6a5c" />)}</g>)}
      <g transform={`translate(1700 960) scale(.5) rotate(20)`}><Flower t={t} p={0.12} /></g><g transform={`translate(1790 130) scale(.34)`}><Flower t={t} p={0.2} /></g>
      <g transform="translate(1290 530)"><Flower t={t} p={0} /></g>
      {rg(6, 26, (r, i) => { const p = mod(r() - t), x = r() * 1100; return <path key={i} d={star(x + 20 * wave(t, 1, r()), 60 + p * 960, 6 + r() * 9, 2.4, 4)} fill="#f2c45a" opacity={Math.sin(p * Math.PI) * 0.65} />; })}
    </Svg>
  );
};
