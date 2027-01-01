import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

type R = {x: number; h: number; l: number; k: number; p: number; y: number; s: number};
const mk = (s: number, n: number, y: number, h0: number, h1: number, sz: number): R[] => rg(s, n, (r, i) => ({x: ((i + r()) / n) * (W + 120) - 60, h: h0 + r() * (h1 - h0), l: (r() - 0.5) * 130, k: Math.floor(r() * 4), p: r(), y: y + r() * 20, s: sz}));
const A1 = mk(3, 90, 830, 110, 230, 0.5), A2 = mk(6, 52, 960, 240, 430, 0.8), A3 = mk(9, 26, 1100, 430, 720, 1.25);
export const X0117HoarfrostReeds: React.FC = () => {
  const t = useT();

  const reed = (q: R, i: number, c: string, o: number) => { const sw = (wave(t, 1, q.p * 0.3 - q.x / 2600) + 0.35 * wave(t, 3, q.p)) * q.h * 0.055 + q.l * (q.h / 500), P = (u: number) => [q.x + sw * u * u, q.y - q.h * u], tp = P(1), a = (Math.atan2(sw * 2, q.h) * 180) / Math.PI, cr = Math.round(9 + q.h / 26); return <g key={i} opacity={o} strokeLinecap="round" fill="none"><path d={poly(seq(9).map((j) => P(j / 8)), false)} stroke={c} strokeWidth={3.2 * q.s} /><path d={poly(seq(9).map((j) => { const b = P(j / 8); return [b[0] + 2.4 * q.s, b[1] + (j % 2)]; }), false)} stroke={c} strokeWidth={1.2 * q.s} opacity={0.6} />
    {seq(cr).map((j) => { const u = 0.2 + (j / cr) * 0.78, b = P(u), L = (9 + 8 * Math.abs(Math.sin(j * 2.7 + q.x))) * q.s; return <path key={j} d={`M${b[0]} ${b[1]}l${-L} ${-L * 0.5}m${L} ${L * 0.5}l${-L * 0.7} ${L * 0.2}`} stroke="#ffffff" strokeWidth={2.2 * q.s} />; })}
    <g transform={`translate(${tp[0]} ${tp[1]}) rotate(${a}) scale(${q.s})`}>{q.k === 0 ? <><path d="M0 -10V-118" stroke={c} strokeWidth={3} /><rect x={-11} y={-92} width={22} height={88} rx={11} fill="#8a7a68" stroke={c} strokeWidth={2.4} />{seq(7).map((j) => <path key={j} d={`M-9 ${-84 + j * 12}l8 5M2 ${-80 + j * 12}l8 5`} stroke={c} strokeWidth={1.5} opacity={0.7} />)}<path d="M-12 -84Q-16 -40 -11 -10M-9 -93Q0 -102 9 -93" stroke="#fff" strokeWidth={6} /></> : q.k < 3 ? seq(15).map((j) => { const s = j % 2 ? 1 : -1, L = 56 - j * 2.4; return <path key={j} d={`M0 ${-j * 8}q${s * L * 0.5} ${-14} ${s * L * 0.72 + 12} ${4 + j * 0.4}`} stroke={j % 3 ? c : '#ffffff'} strokeWidth={2.2} />; }) : seq(9).map((j) => { const b = (j - 4) * 0.27; return <g key={j}><path d={`M0 0L${Math.sin(b) * 62} ${-Math.cos(b) * 62}`} stroke={c} strokeWidth={1.8} /><circle cx={Math.sin(b) * 64} cy={-Math.cos(b) * 64} r={6} fill="#fff" stroke={c} strokeWidth={1.4} /></g>; })}</g>
    <path d={`M${P(0.34)[0]} ${P(0.34)[1]}q${34 * q.s * (i % 2 ? 1 : -1)} ${-60 * q.s} ${84 * q.s * (i % 2 ? 1 : -1)} ${-44 * q.s + sw * 0.1}`} stroke={c} strokeWidth={4 * q.s} /></g>; };
  return (
    <Svg bg="#e9e6df">
      <defs><LG id="b" c={['#dcdcd9', '#f1eee7 .5', '#e2ddd2']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d={rg(2, 900, (r) => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(r() * 10 - 5).toFixed(0)} ${(r() * 10 - 5).toFixed(0)}`).join('')} stroke="#b5aea0" strokeWidth={1.2} opacity={0.35} />
      <circle cx={1440} cy={330} r={92} fill="#f9f6ee" stroke="#a89f90" strokeWidth={2} /><path d={seq(15).map((i) => `M${1360 + i * 5} ${262 + i * 9}l${150 - i * 4} -30`).join('')} stroke="#c9c1b2" strokeWidth={1.6} opacity={0.5} />
      <path d={seq(64).map((i) => { const x = i * 31, h = 60 + 50 * Math.abs(Math.sin(i * 1.7)) + 30 * Math.abs(Math.sin(i * 0.31)); return `M${x} 640L${x + 12} ${640 - h}L${x + 26} 640`; }).join('')} stroke="#a39c90" strokeWidth={2} fill="none" /><path d={seq(230).map((i) => { const x = i * 8.4; return `M${x} 642l10 ${-22 - 40 * Math.abs(Math.sin(i * 0.43))}`; }).join('')} stroke="#a39c90" strokeWidth={1.3} opacity={0.6} />
      <path d="M0 644H1920V850H0Z" fill="#dfe3e4" opacity={0.7} />{rg(5, 54, (r, i) => { const y = 656 + r() * 170; return <path key={i} d={`M${r() * W + 16 * wave(t, 1, r())} ${y}h${60 + r() * 260}`} stroke={i % 2 ? '#a3a5a4' : '#fff'} strokeWidth={1.6 + r() * 2} opacity={0.5} />; })}
      {A1.map((q, i) => reed(q, i, '#a39888', 0.8))}<path d="M0 840C400 816 900 850 1300 830C1600 818 1800 840 1920 832V1080H0Z" fill="#f6f4ee" opacity={0.9} />{A2.map((q, i) => reed(q, i, '#7d7264', 0.95))}<path d="M0 980C500 950 1100 990 1920 964V1080H0Z" fill="#fbfaf6" />{A3.map((q, i) => reed(q, i, '#544b42', 1))}
      {rg(13, 90, (r, i) => { const p = mod(r() + t), s = 3 + r() * 7; return <g key={i} transform={`translate(${r() * W + 50 * p + 20 * wave(t, 1, r())} ${p * 1140 - 30}) rotate(${r() * 90 + 90 * t * (i % 2 ? 2 : -2)})`}><path d={`M${-s} 0H${s}M0 ${-s}V${s}`} stroke={i % 3 ? '#ffffff' : '#a39c90'} strokeWidth={2} strokeLinecap="round" /></g>; })}
    </Svg>
  );
};
