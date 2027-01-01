import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {along, arr, C, Ctx, Cv, G, mod, P2, rnd, S, spl, topBike} from './kit1720';

/** Diorama kertas dari atas: peloton berpecah dua mengelilingi bulatan dan bergabung semula. */
const CX = 960, CY = 540, R = 285, PAT = rnd(4, 60, (r) => r());
const mk = (s: number, o: number) => spl([[-300, CY + s * o], [200, CY + s * o], [CX - R - 190, CY + s * (o + 6)], ...arr(7, (i) => { const a = Math.PI - 0.5 - (i / 6) * (Math.PI - 1), r = R + 6 + o * 0.9; return [CX + r * Math.cos(a), CY + s * r * Math.sin(a)] as P2; }), [CX + R + 190, CY + s * (o + 6)], [1720, CY + s * o], [2220, CY + s * o]], 14);
const PT = arr(26, (i) => mk(i % 2 ? 1 : -1, 26 + ((i * 29) % 50)));
const draw = (c: Ctx, t: number) => { arr(26, (i) => { const q = mod(i / 26 + t * 1 + 0.004 * wave(t, 3, i * 0.19)), [x, y, a] = along(PT[i], q); topBike(c, x, y, a, 0.34, {f: ['#e85d75', '#f7c548', '#ffffff', '#2f80c0', '#8f5bd0'][i % 5], shadow: '#1d2a2455', sd: [9, 13]}); }); };
export const P0825RoundaboutSplit: React.FC = () => {
  const t = useT(), pet = (n: number, r: number, k: number) => C(arr(n * 2, (i) => { const a = (i / (n * 2)) * TAU, q = i % 2 ? r : r * k; return [Math.cos(a) * q, Math.sin(a) * q] as P2; }), true);
  const pap = (d: string, f: string, o = 10) => <><path d={d} fill="#1b3a2a" opacity={0.26} transform={`translate(${o} ${o * 1.3})`} /><path d={d} fill={f} /></>;
  return <AbsoluteFill><S bg="#a9d18e">
    <defs><G id="g" s={[[0, '#b5d99a'], [1, '#93c47d']]} v={[0, 0, 1, 1]} /></defs><rect width={1920} height={1080} fill="url(#g)" />
    {rnd(7, 30, (r, i) => <path key={i} d={`M${r() * 1920} ${r() * 1080}q60 ${-30 + r() * 60} ${120 + r() * 120} 0`} stroke="#84b56c" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />)}
    {/* jalan */}
    {['#1b3a2a', '#f4efe2', '#59616d'].map((c, k) => <g key={k} opacity={k ? 1 : 0.26} transform={k ? '' : 'translate(10 14)'} fill={c} stroke={c}><rect x={-20} y={CY - 116 + (k === 2 ? 12 : 0)} width={1960} height={232 - (k === 2 ? 24 : 0)} stroke="none" /><rect x={CX - 104 + (k === 2 ? 12 : 0)} y={-20} width={208 - (k === 2 ? 24 : 0)} height={1120} stroke="none" /><circle cx={CX} cy={CY} r={R + 118 - (k === 2 ? 12 : 0)} stroke="none" /></g>)}
    <circle cx={CX} cy={CY} r={R + 40} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="34 30" opacity={0.7} />{[[-20, 560], [1360, 1940]].map(([a, b], i) => <path key={i} d={`M${a} ${CY}H${b}`} stroke="#fff" strokeWidth={6} strokeDasharray="50 36" opacity={0.7} />)}{[[-20, 130], [950, 1100]].map(([a, b], i) => <path key={i} d={`M${CX} ${a}V${b}`} stroke="#fff" strokeWidth={6} strokeDasharray="40 30" opacity={0.7} />)}
    {arr(6, (i) => <g key={i}><rect x={CX - 88 + i * 31} y={96} width={18} height={60} fill="#fff" opacity={0.85} /><rect x={CX - 88 + i * 31} y={924} width={18} height={60} fill="#fff" opacity={0.85} /></g>)}
    {/* pulau bertaman */}
    <g transform={`translate(${CX} ${CY})`}>{pap(`M${R - 62} 0A${R - 62} ${R - 62} 0 1 1 ${-R + 62} 0A${R - 62} ${R - 62} 0 1 1 ${R - 62} 0Z`, '#f4efe2')}<circle r={R - 78} fill="#7fb765" /><g transform={`rotate(${t * 30})`}>{pap(pet(12, 178, 0.82), '#f28da6', 7)}</g><g transform={`rotate(${-t * 30})`}>{pap(pet(12, 136, 0.8), '#ffd166', 7)}</g><g transform={`rotate(${t * 36})`}>{pap(pet(10, 96, 0.78), '#ef6f6c', 7)}</g>{pap('M58 0A58 58 0 1 1 -58 0A58 58 0 1 1 58 0Z', '#8fd3e8', 7)}{arr(3, (i) => { const q = mod(t * 3 + i / 3); return <circle key={i} r={6 + q * 48} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - q} />; })}{pap('M16 0A16 16 0 1 1 -16 0A16 16 0 1 1 16 0Z', '#f4efe2', 4)}</g>
    {/* rumah kertas dan pokok */}
    {[[190, 160, '#e07a5f', 200, 130], [470, 130, '#81b29a', 150, 120], [1420, 150, '#f2cc8f', 190, 130], [1730, 190, '#e07a5f', 160, 150], [200, 920, '#f2cc8f', 190, 140], [500, 950, '#6d8fc7', 150, 120], [1450, 930, '#e07a5f', 180, 130], [1740, 910, '#81b29a', 170, 150]].map(([x, y, c, w, h], i) => { const X = x as number, Y = y as number, a = (w as number) / 2, b = (h as number) / 2; return <g key={i}><path d={`M${X - a + 20} ${Y - b + 26}h${2 * a}v${2 * b}h${-2 * a}z`} fill="#1b3a2a" opacity={0.28} /><path d={`M${X - a} ${Y - b}h${2 * a}v${b}h${-2 * a}z`} fill={c as string} /><path d={`M${X - a} ${Y}h${2 * a}v${b}h${-2 * a}z`} fill={c as string} /><path d={`M${X - a} ${Y}h${2 * a}v${b}h${-2 * a}z`} fill="#000" opacity={0.15} /><path d={`M${X - a} ${Y}h${2 * a}`} stroke="#fff" strokeWidth={4} opacity={0.6} /><rect x={X + a * 0.4} y={Y - b * 0.6} width={22} height={22} fill="#f4efe2" /></g>; })}
    {PAT.slice(0, 34).map((p, i) => { const x = mod(i * 0.381) * 1900 + 10, y = (i % 2 ? 40 : 740) + PAT[(i * 7) % 60] * 320; return Math.hypot(x - CX, y - CY) < R + 190 || Math.abs(x - CX) < 180 || Math.abs(y - CY) < 190 ? null : <g key={i} transform={`translate(${x} ${y}) rotate(${6 * wave(t, 1, p)})`}>{pap(pet(7, 40 + p * 22, 0.78), '#4f9a5b', 9)}<path d={pet(7, 24 + p * 12, 0.78)} fill="#76bd72" /></g>; })}
  </S><Cv draw={draw} /></AbsoluteFill>;
};
