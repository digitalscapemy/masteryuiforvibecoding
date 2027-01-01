import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 960, CY = 480;
export const X0060SatinBow: React.FC = () => {
  const t = useT();

  const k = 1 - 0.94 * pulse(t, 0.5, 0.13), br = 1 + 0.02 * wave(t, 2), hl = mod(t * 2);
  const loop = (s: number, z: number) => { const L = (150 + 270 * k) * z * br, U = (60 + 130 * k) * z, D = (26 + 66 * k) * z; return {o: `M0 -22C${s * L * 0.25} ${-U * 1.25} ${s * L * 0.95} ${-U * 1.45} ${s * L} ${-U * 0.5}C${s * L * 1.06} ${D * 0.7} ${s * L * 0.5} ${D * 1.25} 0 26Z`, i: `M${s * 30} -8C${s * L * 0.34} ${-U * 0.62} ${s * L * 0.72} ${-U * 0.92} ${s * L * 0.82} ${-U * 0.44}C${s * L * 0.86} ${D * 0.2} ${s * L * 0.46} ${D * 0.5} ${s * 30} 8Z`, L, U, D}; };
  const a = loop(-1, 1), b = loop(1, 1), c = loop(-1, 0.72), d = loop(1, 0.72), f = 14 * wave(t, 1), T = 1 - k;
  const tail = (s: number, m: number) => `M${s * 6} 10C${s * 50} ${90 + m} ${s * (70 + 60 * k)} ${170 + m} ${s * (150 + 170 * k + f * s)} ${300 + 60 * T + m}L${s * (96 + 150 * k + f * s)} ${362 + 60 * T + m}L${s * (52 + 120 * k + f * s)} ${318 + 60 * T + m}C${s * (10 + 40 * k)} ${210 + m} ${s * 6} ${120 + m} ${-s * 20} 26Z`;
  const st = (id: string, h: boolean, p: number, dk: string, md: string, lt: string) => <linearGradient key={id} id={id} x1="0" y1="0" x2={h ? 1 : 0.35} y2={h ? 0.3 : 1}>{seq(9).map((i) => { const o = i / 8, g = Math.exp(-(((mod(o - hl - p + 0.5) - 0.5) / 0.1) ** 2)); return <stop key={i} offset={o} stopColor={mix(mix(dk, md, 0.3 + 0.7 * (0.5 + 0.5 * Math.cos(i * 1.9 + p * 6))), lt, g * 0.8)} />; })}</linearGradient>;
  return (
    <Svg bg="#f3ebe0">
      <defs><RG id="bg" c={['#fffdf8', '#f4ebdd .6', '#d8c6ac']} r={0.75} />{st('a', true, 0, '#0c4a38', '#1f8a68', '#b8f0d6')}{st('b', true, 0.3, '#0c4a38', '#1f8a68', '#b8f0d6')}{st('c', true, 0.5, '#0a3d2f', '#197457', '#9fe6c6')}{st('t', false, 0.2, '#0c4a38', '#1c7f60', '#b8f0d6')}{st('r', true, 0.1, '#0e5440', '#23936f', '#c4f5de')}<RG id="in" c={['#062a20', '#0c4a38 .7', '#12634c']} /><RG id="s" c={['#6b5436 0 .4', '#6b5436 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{seq(9).map((i) => seq(5).map((j) => <path key={`${i}-${j}`} d={star(120 + i * 210 + (j % 2) * 105, 110 + j * 215, 15, 4, 4)} fill="#dcc9a2" opacity={0.5} />))}
      <path d={`M0 ${CY - 44}H${W}V${CY + 44}H0Z`} fill="#6b5436" opacity={0.16} transform="translate(0 16)" /><path d={`M0 ${CY - 44}H${W}V${CY + 44}H0Z`} fill="url(#r)" /><path d={`M0 ${CY - 36}H${W}M0 ${CY + 36}H${W}`} stroke="#d9b45a" strokeWidth={4} />
      <ellipse cx={CX} cy={CY + 90} rx={a.L * 1.1} ry={120} fill="url(#s)" />
      <g transform={`translate(${CX} ${CY}) rotate(${1.5 * wave(t, 1)})`}>
        {[-1, 1].map((s) => <g key={s}><path d={tail(s, 0)} fill="#4a3a22" opacity={0.18} transform="translate(12 20)" /><path d={tail(s, 0)} fill="url(#t)" /></g>)}
        {[a, b, c, d].map((q, i) => <g key={i} transform={i > 1 ? `rotate(${i === 2 ? 16 : -16})` : ''}><path d={q.o} fill="#062a20" opacity={0.25} transform="translate(6 18)" /><path d={q.o} fill={`url(#${['a', 'b', 'c', 'c'][i]})`} /><path d={q.i} fill="url(#in)" opacity={0.9} /><path d={q.o} fill="none" stroke="#d9b45a" strokeWidth={3} opacity={0.85} />{(() => { const s = i % 2 ? 1 : -1; return <path d={`M${s * 30} -14C${s * q.L * 0.3} ${-q.U * 0.9} ${s * q.L * 0.6} ${-q.U * 1.12} ${s * q.L * 0.8} ${-q.U * 0.9}M${s * 34} 18C${s * q.L * 0.3} ${q.D * 0.8} ${s * q.L * 0.55} ${q.D * 0.85} ${s * q.L * 0.76} ${q.D * 0.4}`} stroke="#d8ffec" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4} />; })()}</g>)}
        <path d={`M${-46 - 8 * T} -48Q0 -66 ${46 + 8 * T} -48Q${62 + 10 * T} 0 ${46 + 8 * T} 50Q0 68 ${-46 - 8 * T} 50Q${-62 - 10 * T} 0 ${-46 - 8 * T} -48Z`} fill="url(#a)" stroke="#d9b45a" strokeWidth={3} /><path d="M-22 -50Q-30 0 -20 52M8 -54Q0 0 12 56M30 -50Q24 0 30 50" stroke="#062a20" strokeWidth={4} fill="none" opacity={0.35} />
      </g>
      {rg(3, 34, (r, i) => { const p = mod(r() + t); return <g key={i} transform={`translate(${r() * W + 24 * wave(t, 1, r())} ${p * 1140 - 30}) rotate(${r() * 360 + t * 360})`} opacity={Math.sin(p * Math.PI) * 0.8}><rect x={-7} y={-3} width={14} height={6} fill={i % 2 ? '#d9b45a' : '#2b9a74'} /></g>; })}
    </Svg>
  );
};
