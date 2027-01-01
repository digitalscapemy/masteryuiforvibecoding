import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** sinar matahari kertas berlipat: sinar berputar perlahan. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0996SunburstFold: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#ffc52e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="p" s="#ffb000 #ffd24d" /><RG id="o" s="#7a4300@0 #7a4300@0:0.5 #7a4300@0.32" cx={960} cy={1000} r={1350} u /></defs>
<g transform={`translate(960 1000) rotate(${t * 20})`}>{rep(36, (i) => { const a = (i * 10 * Math.PI) / 180, f = 10, b = a + (f * Math.PI) / 180, m = (a + b) / 2, R1 = 1500, l = 0.5 + 0.5 * Math.sin(m + (t * 20 * Math.PI) / 180 - 0.6), p = (q: number, r = R1) => `${Math.cos(q) * r} ${Math.sin(q) * r}`; return <g key={i}><path d={`M0 0L${p(a)}L${p(m)}Z`} fill={mix('#ffd75e', '#fff6d6', l)} stroke={mix('#ffd75e', '#fff6d6', l)} /><path d={`M0 0L${p(m)}L${p(b)}Z`} fill={mix('#e58e00', '#ffb629', l)} stroke={mix('#e58e00', '#ffb629', l)} /></g>; })}</g>
<rect {...R(W, H)} fill="url(#o)" />
<g transform="translate(960 1000)">{[330, 262, 196].map((r, j) => <g key={j} transform={`rotate(${(j % 2 ? -1 : 1) * t * 30})`}>{rep(24, (i) => { const a = (i * 15 * Math.PI) / 180, b = a + 0.1309, e = b + 0.1309, r2 = r - 26; return <g key={i}><path d={`M0 0L${Math.cos(a) * r2} ${Math.sin(a) * r2}L${Math.cos(b) * r} ${Math.sin(b) * r}Z`} fill={['#ffffff', '#ff7b3a', '#fff3d1'][j]} /><path d={`M0 0L${Math.cos(b) * r} ${Math.sin(b) * r}L${Math.cos(e) * r2} ${Math.sin(e) * r2}Z`} fill={lit(['#ffffff', '#ff7b3a', '#fff3d1'][j], -0.13)} /></g>; })}</g>)}<circle r={120} fill="#ffb000" /><circle r={120} fill="none" stroke="#fff" strokeWidth={8} /></g>
      </svg>
    </AbsoluteFill>
  );
};
