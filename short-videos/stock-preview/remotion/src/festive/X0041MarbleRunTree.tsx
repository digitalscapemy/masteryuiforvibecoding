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
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 1290, TR = 5;
const at = (u: number) => { const a = -Math.PI / 2 + u * TAU * TR, R = 46 + u * 330; return {x: CX + Math.cos(a) * R, y: 250 + u * 610 + Math.sin(a) * R * 0.2, z: Math.sin(a), R, a}; };
const MC = [['#ff8a7a', '#d8342f', '#7d1216'], ['#8fe0ff', '#2f8fd0', '#123f70'], ['#ffe9a0', '#f0b429', '#8a5a0c'], ['#b9f0b0', '#3fa35a', '#15512c'], ['#f4c8ff', '#a65ad0', '#4d1f70']];
export const X0041MarbleRunTree: React.FC = () => {
  const t = useT();

  const n = 300, seg = seq(n).map((i) => { const a = at(i / n), b = at((i + 1.3) / n); return {z: a.z, a, b, i}; });
  const M = 22, mb = seq(M).map((i) => { const v = mod(i / M + t * 3 / 1), u = v ** 0.9; const p = at(u); return {p, i: i, k: Math.min(1, v * 26, (1 - v) * 40)}; });
  const layer = (f: boolean) => <g>
    {seg.filter((s) => s.z > 0 === f).map((s) => { const w = 17, c = mix('#8a5630', '#e8b77c', (s.z + 1) / 2); return <g key={s.i}><path d={poly([[s.a.x, s.a.y + 6], [s.b.x, s.b.y + 6], [s.b.x, s.b.y + 22], [s.a.x, s.a.y + 22]])} fill={mix(c, '#4a2814', 0.45)} /><path d={`M${s.a.x} ${s.a.y}L${s.b.x} ${s.b.y}`} stroke={c} strokeWidth={w} strokeLinecap="round" /><path d={`M${s.a.x} ${s.a.y - 7}L${s.b.x} ${s.b.y - 7}`} stroke={mix(c, '#fff2d8', 0.45)} strokeWidth={3} /></g>; })}
    {seq(40).map((i) => { const p = at((i + 0.5) / 40); return p.z > 0 === f && <path key={i} d={`M${p.x} ${p.y + 20}V${p.y + 20 + 26}`} stroke="#a86c3e" strokeWidth={6} strokeLinecap="round" opacity={0} />; })}
    {mb.filter((m) => m.p.z > 0 === f).map((m) => { const q = m.i % 5, r = (13 + 3 * m.p.z) * m.k; return <g key={m.i} transform={`translate(${m.p.x} ${m.p.y - 14})`}><ellipse cy={12} rx={r} ry={5} fill="#3a1f10" opacity={0.4} /><circle r={r} fill={`url(#m${q})`} /><circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.26} fill="#fff" opacity={0.9} /></g>; })}
  </g>;
  const end = at(1);
  return (
    <Svg bg="#cfe3e0">
      <defs><RG id="b" c={['#f3f8f3', '#cfe4df .55', '#93bab6']} x={0.6} y={0.35} r={0.85} /><LG id="fl" c={['#e9cfa6', '#c79f6c']} />{MC.map((c, i) => <RG key={i} id={`m${i}`} c={[c[0], c[1] + ' .55', c[2]]} x={0.38} y={0.34} r={0.7} />)}<LG id="po" h c={['#8a5630', '#e2ac70 .4', '#a06a3c']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{[[170, 300], [460, 300]].map(([x, y], i) => <g key={i}><rect x={x} y={y - 150} width={220} height={260} rx={8} fill="#fff" opacity={0.55} /><circle cx={x + 110} cy={y - 50} r={52} fill={['#f0b429', '#e86a5a'][i]} opacity={0.5} /><path d={`M${x + 40} ${y + 70}l70 -90l70 90Z`} fill={['#3fa35a', '#2f8fd0'][i]} opacity={0.5} /></g>)}
      <rect y={900} width={W} height={180} fill="url(#fl)" /><path d={`M0 900H${W}`} stroke="#fff3dc" strokeWidth={5} />{seq(6).map((i) => <path key={i} d={`M0 ${924 + i * i * 5 + i * 8}H${W}`} stroke="#a87c4a" strokeWidth={2} opacity={0.5} />)}
      <ellipse cx={CX} cy={986} rx={470} ry={48} fill="#6b4320" opacity={0.3} /><path d={`M${CX - 430} 952V976A430 56 0 0 0 ${CX + 430} 976V952Z`} fill="#a06a3c" /><ellipse cx={CX} cy={952} rx={430} ry={56} fill="#e2ac70" /><ellipse cx={CX} cy={950} rx={396} ry={46} fill="#b97f4a" />
      {rg(3, 34, (r, i) => { const a = r() * TAU, R = Math.sqrt(r()) * 340, q = MC[i % 5]; return {x: CX + Math.cos(a) * R, y: 946 + Math.sin(a) * R * 0.11, q: i % 5, c: q}; }).sort((a, b) => a.y - b.y).map((m, i) => <g key={i} transform={`translate(${m.x + 3 * wave(t, 3, i * 0.17)} ${m.y})`}><ellipse cy={10} rx={14} ry={5} fill="#3a1f10" opacity={0.35} /><circle cy={-2} r={14} fill={`url(#m${m.q})`} /><circle cx={-5} cy={-8} r={3.6} fill="#fff" opacity={0.85} /></g>)}
      {layer(false)}<path d={`M${CX - 16} 220L${CX - 24} 950H${CX + 24}L${CX + 16} 220Z`} fill="url(#po)" />{layer(true)}
      <path d={`M${end.x - 10} ${end.y + 10}l10 60`} stroke="#a86c3e" strokeWidth={0} />
      <g transform={`translate(${CX} 176) rotate(${t * 72})`}><path d={star(0, 0, 64, 28)} fill="#f0b429" stroke="#f0b429" strokeWidth={14} strokeLinejoin="round" /><path d={star(0, 0, 40, 17)} fill="#ffe08a" /></g>
    </Svg>
  );
};
