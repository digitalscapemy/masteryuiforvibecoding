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
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 640, TR = 4;
const pt = (u: number, off: number, t: number) => { const a = u * TAU * TR + TAU * t, R = 16 + u * 390, z = Math.sin(a), y = 196 + u * 640 + z * (14 + u * 62) + off * (4.5 + u * 9.5); return [CX + Math.cos(a) * R, y, z]; };
const Note: React.FC<{k: number; s: number; c: string}> = ({k, s, c}) => <g transform={`scale(${s})`} fill={c} stroke={c}>{k === 0 ? <><ellipse rx={13} ry={9} transform="rotate(-22)" /><path d="M11 -4V-58" strokeWidth={4} /><path d="M11 -58C14 -42 32 -40 28 -18C26 -32 16 -34 11 -36Z" strokeWidth={1} /></> : k === 1 ? <><ellipse cx={-20} cy={4} rx={13} ry={9} transform="rotate(-22 -20 4)" /><ellipse cx={24} cy={-4} rx={13} ry={9} transform="rotate(-22 24 -4)" /><path d="M-9 0V-54M35 -8V-62" strokeWidth={4} /><path d="M-11 -56L37 -64V-50L-11 -42Z" strokeWidth={1} /></> : <><ellipse rx={13} ry={9} transform="rotate(-22)" /><path d="M11 -4V-58" strokeWidth={4} /></>}</g>;
export const X0017MelodyTree: React.FC = () => {
  const t = useT();

  const seg: {z: number; d: string; o: number}[] = [], n = 150;
  for (let l = -2; l <= 2; l++) for (let i = 0; i < n; i += 3) { const p = seq(4).map((k) => pt((i + k) / n, l, t)); seg.push({z: p[1][2], d: poly(p, false), o: 1}); }
  const notes = seq(26).map((i) => { const u = mod(i / 26 + t), l = [-2, 0, 1, -1, 2, 0, -1][i % 7], p = pt(u, l, t); return {z: p[2], x: p[0], y: p[1] + 5 * wave(t, 4, i * 0.3), s: (0.5 + u * 1.1) * (0.8 + 0.2 * p[2]) * Math.min(1, u * 9, (1 - u) * 14), k: i % 3, i}; });
  const layer = (f: boolean) => <g>{seg.filter((s) => s.z > 0 === f).map((s, i) => <path key={i} d={s.d} fill="none" stroke={mix('#8f5a2a', '#ffd98a', (s.z + 1) / 2)} strokeWidth={f ? 3.4 : 2.2} opacity={0.35 + 0.325 * (s.z + 1)} />)}{notes.filter((q) => q.z > 0 === f).map((q) => <g key={q.i} transform={`translate(${q.x} ${q.y}) rotate(${10 * wave(t, 3, q.i * 0.2)})`} opacity={f ? 1 : 0.5}><Note k={q.k} s={Math.max(0, q.s)} c={q.i % 4 === 0 ? '#ff8d7a' : f ? '#fff2cf' : '#c98f4c'} /></g>)}</g>;
  return (
    <Svg bg="#3d0a1c">
      <defs><RG id="b" c={['#8a1f3c', '#560f28 .5', '#270612']} x={0.34} y={0.48} r={0.85} /><RG id="g" c={['#ffdf98 0 .8', '#ffb95a .3 .25', '#ffb95a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(5).map((i) => <path key={i} d={`M1060 ${400 + i * 46}` + seq(18).map((k) => `L${1060 + (k + 1) * 50} ${(400 + i * 46 + 40 * Math.sin(k * 0.42 + TAU * t)).toFixed(1)}`).join('')} stroke="#e7b061" strokeWidth={2} fill="none" opacity={0.12} />)}
      <ellipse cx={CX} cy={900} rx={440} ry={44} fill="#16030a" opacity={0.55} />
      {layer(false)}<path d={`M${CX - 7} 210L${CX - 16} 900H${CX + 16}L${CX + 7} 210Z`} fill="#a8672c" opacity={0.55} />{layer(true)}
      <circle cx={CX} cy={150} r={170} fill="url(#g)" opacity={0.75 + 0.2 * wave(t, 2)} /><g transform={`translate(${CX} 150) rotate(${6 * wave(t, 2)})`}><path d={star(0, 0, 58, 23)} fill="#ffe3a0" stroke="#fff7de" strokeWidth={3} strokeLinejoin="round" /></g>
      {rg(5, 60, (r, i) => <circle key={i} cx={r() * W} cy={mod(r() - t * (1 + (i % 2))) * H} r={1 + r() * 3} fill="#ffd98a" opacity={0.15 + 0.35 * (0.5 + 0.5 * wave(t, 3, r()))} />)}
    </Svg>
  );
};
