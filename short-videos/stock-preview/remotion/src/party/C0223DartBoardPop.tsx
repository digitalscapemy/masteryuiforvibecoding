import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** papan belon permainan dengan anak panah | anak panah kena, belon letup dan ganti | gerai pesta ria | hadapan | pop art titik | merah, kuning, cyan | kanan */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const C = ['#ff2f4f', '#ffd400', '#00b8e6', '#ff8a00', '#16c172'];
const G = Array.from({length: 24}, (_, i) => ({x: 190 + (i % 6) * 156, y: 250 + Math.floor(i / 6) * 198, c: C[(i * 3 + Math.floor(i / 6)) % 5], i}));
const HIT = [8, 16, 3, 13, 21, 5];

export const C0223DartBoardPop: React.FC = () => {
  const t = useT();
const k = Math.floor(md(t) * 6), u = md(t * 6), b = G[HIT[k]], fl = cl(u / 0.3), e = fl * fl, dx = 1500 - (1500 - b.x) * e, dy = 1180 - (1180 - b.y) * e - Math.sin(fl * Math.PI) * 130, ang = (Math.atan2(b.y - 1180 - Math.cos(fl * Math.PI) * 400, b.x - 1500) * 180) / Math.PI, pop = cl((u - 0.3) / 0.26), sh = u > 0.3 ? Math.sin(u * 60) * Math.exp(-(u - 0.3) * 12) * 9 : 0;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#ffe14a" />{Array.from({length: 24 * 14}, (_, i) => { const x = (i % 24) * 84 + (Math.floor(i / 24) % 2) * 42, y = Math.floor(i / 24) * 82; return <circle key={i} cx={x} cy={y} r={cl((x - 1050) / 46, 0, 22) * (1 + 0.14 * wave(t, 2, x / 2000))} fill="#ff9d1f" />; })}
    <g transform={`translate(${sh} ${sh * 0.5})`} stroke="#17132b" strokeWidth={9} strokeLinejoin="round"><rect x={110} y={134} width={1020} height={866} rx={20} fill="#17132b" /><rect x={84} y={104} width={1020} height={866} rx={20} fill="#fff" /><rect x={112} y={132} width={964} height={810} fill="#2b57d9" /><g stroke="none" fill="#5b82f2">{Array.from({length: 7}, (_, i) => <rect key={i} x={112 + i * 150} y={132} width={66} height={810} />)}</g>
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${84 + i * 113.3} 104h113.3v44a56 50 0 0 1 -113.3 0Z`} fill={i % 2 ? '#fff' : '#ff2f4f'} strokeWidth={6} />)}</g>
    {G.map((q) => { const last = HIT.indexOf(q.i), hit = q.i === HIT[k] && u > 0.3; let s = 1; if (last >= 0) { const since = md(t - (last + 0.3) / 6); s = since < 0.1 ? 0 : seg(since, 0.1, 0.15); } if (hit) s = 0; if (s <= 0) return null; return <g key={q.i} transform={`translate(${q.x + sh} ${q.y + sh * 0.5}) rotate(${wave(t, 2, q.i * 0.13) * 5}) scale(${s})`} stroke="#17132b" strokeWidth={7}><path d="M-9 82L9 82L4 66H-4Z" fill={q.c} /><path d="M0 -62C42 -62 60 -30 58 2C56 38 26 60 0 68C-26 60 -56 38 -58 2C-60 -30 -42 -62 0 -62Z" fill={q.c} /><g stroke="none">{[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={14 + (j % 3) * 14} cy={14 + Math.floor(j / 3) * 15 - (j % 3) * 6} r={4.5} fill="#17132b" opacity={0.45} />)}<path d="M-38 -12Q-38 -42 -12 -48Q-26 -32 -26 -10Z" fill="#fff" /></g></g>; })}
    {pop > 0 && pop < 1 && <g transform={`translate(${b.x} ${b.y}) rotate(${k * 17})`}><path d={star(150 * ez(pop * 2.2) + 20, 74 * ez(pop * 2.2) + 10, 11)} fill="#fff" stroke="#17132b" strokeWidth={9} strokeLinejoin="round" opacity={1 - seg(pop, 0.7, 1)} /><path d={star(104 * ez(pop * 2.2), 50 * ez(pop * 2.2), 11)} fill="#ffd400" opacity={1 - seg(pop, 0.6, 0.9)} />{Array.from({length: 9}, (_, i) => { const a = i * 0.7; return <path key={i} d="M-12 -7Q4 -16 14 0Q2 12 -12 8Z" fill={b.c} stroke="#17132b" strokeWidth={4} transform={`translate(${Math.cos(a) * pop * 210} ${Math.sin(a) * pop * 210 + pop * pop * 120}) rotate(${i * 50 + pop * 300}) scale(${1.5 * (1 - pop * 0.7)})`} />; })}</g>}
    {u < 0.94 && <g transform={`translate(${dx + sh} ${dy}) rotate(${u < 0.3 ? ang : ang + Math.sin(u * 70) * Math.exp(-(u - 0.3) * 9) * 7}) scale(${1.5 - 0.35 * e}) translate(0 0)`} opacity={1 - seg(u, 0.84, 0.94)} stroke="#17132b" strokeWidth={5} strokeLinejoin="round"><path d="M-40 -5H4L4 5H-40Z" fill="#dfe6f0" /><path d="M-120 -11H-40V11H-120Z" fill="#ff8a00" /><path d="M-120 -4H-160L-196 -34H-170L-140 -4ZM-120 4H-160L-196 34H-170L-140 4Z" fill="#ff2f4f" /></g>}
  </Svg></AbsoluteFill>;
};
