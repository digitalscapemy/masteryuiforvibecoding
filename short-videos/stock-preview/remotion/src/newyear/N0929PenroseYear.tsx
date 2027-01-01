import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** 2028 blok mustahil: jalur cahaya merayap di sisi. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const V: Record<string, number[][]> = {2: [[0, 4], [1, 4], [2, 4], [2, 3], [2, 2], [1, 2], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0]], 0: [[0, 4], [1, 4], [2, 4], [2, 3], [2, 2], [2, 1], [2, 0], [1, 0], [0, 0], [0, 1], [0, 2], [0, 3]], 8: [[0, 4], [1, 4], [2, 4], [2, 3], [2, 2], [2, 1], [2, 0], [1, 0], [0, 0], [0, 1], [0, 2], [1, 2], [0, 3]]};
const S = 84;

export const N0929PenroseYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#5b3fd0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#6a4be0 #4a2fb4" a={60} /></defs><rect {...R(W, H)} fill="url(#b)" />{rep(60, (i) => <path key={i} d="M0 -22L19 -11V11L0 22L-19 11V-11Z" transform={`translate(${(i % 10) * 210 + (Math.floor(i / 10) % 2) * 105} ${Math.floor(i / 10) * 210 + 20}) scale(${1 + 0.3 * wave(t, 1, i * 0.07)})`} fill="none" stroke="#8d74f0" strokeWidth={4} opacity={0.5} />)}
{['2', '0', '2', '8'].map((d, j) => <g key={j} transform={`translate(${245 + j * 400} ${700 + 12 * wave(t, 1, j * 0.16)})`}>
{(() => { const n = V[d].length, cub = V[d].map(([x, z], i) => ({x, z, i})).sort((a, b) => a.z - b.z || a.x - b.x); return cub.map(({x, z, i}) => { const g = pulse(t * 2, i / n + j * 0.1, 0.09), X = x * S * 0.866, Y = -z * S + x * S * 0.5, h = S * 0.5, w = S * 0.866; const q = mix('#ffd23f', '#ffffff', g); return <g key={i} transform={`translate(${X} ${Y})`}><path d={`M0 ${-S}L${w} ${-S - h}L${2 * w} ${-S}L${w} ${-S + h}Z`} fill={q} stroke={q} /><path d={`M0 ${-S}L${w} ${-S + h}V${h}L0 0Z`} fill="#ff7a59" stroke="#ff7a59" /><path d={`M${w} ${-S + h}L${2 * w} ${-S}V0L${w} ${h}Z`} fill="#b8337a" stroke="#b8337a" /></g>; }); })()}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
