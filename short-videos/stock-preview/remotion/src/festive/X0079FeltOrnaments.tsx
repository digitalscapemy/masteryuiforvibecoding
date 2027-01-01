import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const SH: Record<string, string> = {
  mitten: 'M-62 130V10C-62 -70 -30 -120 20 -120C70 -120 84 -66 80 -6C92 -30 120 -40 132 -16C142 12 100 50 76 66V130Z', star: star(0, 0, 130, 62), tree: 'M0 -140L70 -50H38L94 30H52L112 110H22V146H-22V110H-112L-52 30H-94L-38 -50H-70Z', heart: 'M0 120C-130 30 -130 -90 -60 -100C-24 -106 -6 -78 0 -56C6 -78 24 -106 60 -100C130 -90 130 30 0 120Z', bird: 'M-130 -10C-90 -20 -80 -90 -10 -96C50 -100 80 -66 92 -40L134 -22L96 -4C90 70 30 96 -30 84C-80 74 -110 40 -130 -10Z', bell: 'M0 -126C50 -116 70 -70 76 0C80 50 90 70 112 88H-112C-90 70 -80 50 -76 0C-70 -70 -50 -116 0 -126Z'};
const IT = [['mitten', 250, 300, '#d2453f'], ['tree', 560, 250, '#3f8a63'], ['heart', 860, 330, '#f3ead8'], ['star', 1160, 250, '#e8b348'], ['bird', 1460, 320, '#6fa3b8'], ['bell', 1730, 250, '#d2453f']] as [string, number, number, string][];
export const X0079FeltOrnaments: React.FC = () => {
  const t = useT();

  const st = Math.floor(t * 60 + 1e-6), q = (st % 60) / 60;
  return (
    <Svg bg="#c9996a">
      <defs><RG id="v" c={['#fff3dc 0 .3', '#fff3dc .5 0', '#4a2a12 1 .45']} x={0.5} y={0.35} r={0.85} /></defs>
      <rect width={W} height={H} fill="#cc9c6c" /><path d={rg(3, 1500, (r) => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(r() * 9).toFixed(0)} ${(r() * 7 - 3).toFixed(0)}`).join('')} stroke="#9c6a3c" strokeWidth={4} strokeLinecap="round" opacity={0.55} /><path d={rg(4, 1000, (r) => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(r() * 7).toFixed(0)} ${(r() * 5 - 2).toFixed(0)}`).join('')} stroke="#ecc79a" strokeWidth={4} strokeLinecap="round" opacity={0.6} /><rect width={W} height={H} fill="url(#v)" />
      {IT.map(([k, x, y, c], i) => { const p = mod(q * 4 + i / 6), a = 11 * Math.sin(TAU * p) + 2 * Math.sin(st * 2.3 + i), dy = -Math.abs(Math.sin(TAU * p)) * 46, sq = 1 + 0.06 * Math.cos(TAU * 2 * p), d = SH[k], dk = mix(c, '#3a1a12', 0.3), lt = k === 'heart' ? '#c9483e' : '#fff6e4'; return <g key={i} transform={`translate(${x} ${y + 150 + dy})`}><g transform={`translate(${14} ${22 - dy * 0.5}) rotate(${a})`} opacity={0.28}><path d={d} fill="#3a1a0a" /></g><g transform={`rotate(${a}) scale(${sq} ${2 - sq})`}><path d={d} fill={dk} stroke={dk} strokeWidth={15} strokeLinejoin="round" transform="translate(3 6)" /><path d={d} fill={c} stroke={c} strokeWidth={13} strokeLinejoin="round" /><path d={d} fill="none" stroke={lt} strokeWidth={5} strokeDasharray="15 11" strokeLinecap="round" transform="scale(.9)" />
        {k === 'mitten' && <><rect x={-76} y={96} width={166} height={52} rx={14} fill="#f3ead8" /><path d="M-60 112v22M-36 112v22M-12 112v22M12 112v22M36 112v22M60 112v22" stroke="#cbb995" strokeWidth={5} strokeLinecap="round" /><path d="M6 -52V28M-28 -12H40M-18 -36L30 12M30 -36L-18 12" stroke="#f3ead8" strokeWidth={8} strokeLinecap="round" /></>}
        {k === 'tree' && [[0, -70, '#e8b348'], [-26, 6, '#d2453f'], [30, -2, '#f3ead8'], [-54, 76, '#f3ead8'], [4, 66, '#e8b348'], [58, 78, '#d2453f']].map(([X, Y, C], j) => <g key={j}><circle cx={+X} cy={+Y} r={15} fill={C as string} /><circle cx={+X - 4} cy={+Y} r={2.6} fill="#3a1a12" /><circle cx={+X + 4} cy={+Y} r={2.6} fill="#3a1a12" /></g>)}
        {k === 'heart' && <><path d="M0 60C-60 16 -58 -40 -28 -44C-10 -46 -3 -32 0 -22C3 -32 10 -46 28 -44C58 -40 60 16 0 60Z" fill="#d2453f" /></>}
        {k === 'star' && <><circle cx={-24} cy={-4} r={8} fill="#3a1a12" /><circle cx={24} cy={-4} r={8} fill="#3a1a12" /><path d="M-16 20Q0 36 16 20" stroke="#3a1a12" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-42} cy={18} r={11} fill="#ef8f6a" /><circle cx={42} cy={18} r={11} fill="#ef8f6a" /></>}
        {k === 'bird' && <><path d="M-60 -6C-20 -40 40 -20 36 16C20 50 -40 44 -60 -6Z" fill="#f3ead8" stroke="#4a7a90" strokeWidth={4} strokeDasharray="10 8" /><circle cx={58} cy={-50} r={8} fill="#3a1a12" /><path d="M94 -40L140 -22L96 -4Z" fill="#e8b348" /></>}
        {k === 'bell' && <><path d="M-92 56H92" stroke="#e8b348" strokeWidth={18} /><circle cy={110} r={24} fill="#e8b348" /><path d={star(0, -26, 34, 15)} fill="#f3ead8" /></>}</g></g>; })}
      {seq(25).map((i) => { const x = i * 80, c = ['#d2453f', '#3f8a63', '#e8b348', '#f3ead8'][i % 4], b = 8 * Math.sin(TAU * (q * 4 + i / 8)); return <g key={i} transform={`translate(${x} ${46 + (i % 2) * 8}) rotate(${b})`}><path d="M-34 -22H34L0 46Z" fill={c} stroke={c} strokeWidth={6} strokeLinejoin="round" /><path d="M-24 -16H24L0 32Z" fill="none" stroke={c === '#f3ead8' ? '#c9483e' : '#fff6e4'} strokeWidth={3.5} strokeDasharray="8 7" /></g>; })}<path d="M0 26H1920" stroke="#f3ead8" strokeWidth={8} strokeDasharray="16 5" />
    </Svg>
  );
};
