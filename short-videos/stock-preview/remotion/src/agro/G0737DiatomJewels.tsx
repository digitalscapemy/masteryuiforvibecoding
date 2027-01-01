import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Susunan radial: lima gelang diatom pelbagai bentuk berputar berlawanan pada langkah simetri. */
export const G0737DiatomJewels: React.FC = () => {
  const t = useT();
  const Ce = (q: number, c: string) => <g stroke={c} fill="none"><circle r={q} fill={c} fillOpacity={0.18} strokeWidth={q * 0.07} /><circle r={q * 0.84} strokeWidth={2.5} />{R(18, (i) => <path key={i} d={`M${Math.cos(i * 0.349) * q * 0.3} ${Math.sin(i * 0.349) * q * 0.3}L${Math.cos(i * 0.349) * q * 0.82} ${Math.sin(i * 0.349) * q * 0.82}`} strokeWidth={3} />)}{[0.42, 0.57, 0.71].map((k) => <circle key={k} r={q * k} strokeWidth={q * 0.05} strokeDasharray={`${q * 0.05} ${(TAU * q * k) / 18 - q * 0.05}`} />)}<circle r={q * 0.26} fill={c} fillOpacity={0.5} strokeWidth={3} /></g>;
  const Pe = (L: number, w: number, c: string) => <g stroke={c}><path d={`M0 ${-L}C${w} ${-L * 0.5} ${w} ${L * 0.5} 0 ${L}C${-w} ${L * 0.5} ${-w} ${-L * 0.5} 0 ${-L}Z`} fill={c} fillOpacity={0.2} strokeWidth={5} /><path d={`M0 ${-L * 0.9}V${L * 0.9}`} strokeWidth={4} /><path d={R(15, (i) => { const y = -L * 0.8 + (i / 14) * L * 1.6, h = w * 0.7 * (1 - (y / L) ** 2); return `M${-h} ${y}L0 ${y + 5}L${h} ${y}`; }).join('')} strokeWidth={2.6} fill="none" /><circle r={w * 0.16} fill={c} /></g>;
  const Tr = (q: number, c: string) => <g stroke={c}><path d={`M0 ${-q}Q${q * 0.3} ${-q * 0.1} ${q * 0.87} ${q * 0.5}Q0 ${q * 0.34} ${-q * 0.87} ${q * 0.5}Q${-q * 0.3} ${-q * 0.1} 0 ${-q}Z`} fill={c} fillOpacity={0.24} strokeWidth={5} strokeLinejoin="round" />{[0, 120, 240].map((a) => <g key={a} transform={`rotate(${a})`}><circle cy={-q * 0.62} r={q * 0.1} fill={c} /><path d={`M0 0V${-q * 0.46}`} strokeWidth={3} /></g>)}<circle r={q * 0.2} fill="none" strokeWidth={4} /></g>;
  const ring = (n: number, rad: number, dir: number, el: React.ReactNode, sp = 0, of = 0) => <g transform={`rotate(${dir * t * 360 / n * 2 + of})`}>{R(n, (i) => <g key={i} transform={`rotate(${i * 360 / n}) translate(0 ${-rad}) rotate(${sp * t * 360})`}>{el}</g>)}</g>;
  const gl = (i: number) => ['#ffd76a', '#f2b53c', '#fff0b8', '#7fe6d6'][i];
  return (
    <Sv bg="#063c40">
      <defs><G id="b" r c={['#2aa39a', '#0d5f62 1 .5', '#042a30']} u="0.5 0.5 0.62" /><G id="h" r c={['#fff3c0 .7', '#ffd76a .15 .5', '#ffd76a 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <g transform="translate(960 540)">
        <circle r={300 + 20 * wave(t, 2)} fill="url(#h)" opacity={0.6} />
        {ring(36, 1060, 1, Pe(70, 24, gl(1)))}{ring(30, 910, -1, Ce(74, gl(0)), 1 / 1)}{ring(30, 760, 1, Pe(86, 30, gl(3)), 0, 6)}{ring(24, 610, -1, Tr(76, gl(2)), 1 / 1)}{ring(24, 610, -1, <circle r={17} fill={gl(3)} />, 0, 7.5)}{ring(18, 462, 1, Ce(68, gl(0)), -1)}{ring(18, 330, -1, Pe(74, 32, gl(2)), 0, 10)}{ring(12, 206, 1, Tr(54, gl(1)), -1)}{ring(12, 206, 1, <circle r={11} fill={gl(3)} />, 0, 15)}
        <g transform={`rotate(${t * 40})`}>{Ce(132, gl(2))}</g>
        {[262, 398, 536, 686, 836, 986].map((q, i) => <circle key={q} r={q} fill="none" stroke="#fff3c0" strokeWidth={3} strokeDasharray="3 15" strokeDashoffset={(i % 2 ? 1 : -1) * t * 18 * 12} strokeLinecap="round" opacity={0.6} pathLength={Math.round(q / 3) * 18} />)}
        {R(16, (i) => { const k = Math.max(0, wave(t, 2, i * 0.27)) ** 3 * 34, a = i * 2.4, q = 200 + i * 48, x = Math.cos(a) * q, y = Math.sin(a) * q * 0.56; return <path key={i} d={`M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z`} fill="#fff" />; })}
      </g>
    </Sv>
  );
};
