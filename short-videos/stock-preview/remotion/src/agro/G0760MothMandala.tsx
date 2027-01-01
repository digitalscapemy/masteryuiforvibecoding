import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Kaleidoskop: empat gelang rama-rama dengan corak sayap berbeza, sayap buka tutup bergelombang dari pusat. */
export const G0760MothMandala: React.FC = () => {
  const t = useT();
  const M = ({v, o}: {v: number; o: number}) => { const C = [['#7a4a2c', '#f2b48a', '#fff0d9', '#2c1a10'], ['#e8a07a', '#7a4430', '#ffe3c4', '#3a1f14'], ['#c9905a', '#4a2c1c', '#fff6e6', '#2c1a10'], ['#a8643f', '#ffd9b4', '#f9e9d0', '#3a1f14']][v]; return <g>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * o} 1)`}><path d="M0 10C40 20 110 60 120 120C124 160 80 180 50 150C20 120 4 60 0 10Z" fill={C[1]} stroke={C[3]} strokeWidth={4} /><circle cx={74} cy={112} r={23} fill={C[2]} /><circle cx={74} cy={112} r={14} fill={C[3]} /><path d="M0 0C20 -60 90 -130 190 -150C206 -110 190 -30 130 20C90 50 30 40 0 0Z" fill={C[0]} stroke={C[3]} strokeWidth={4} /><path d="M24 -34C70 -70 130 -96 184 -106M12 -10C70 -30 130 -40 172 -44" stroke={C[1]} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M40 20C90 20 130 -10 160 -50" stroke={C[2]} strokeWidth={6} strokeDasharray="3 13" strokeLinecap="round" fill="none" /><circle cx={120} cy={-66} r={26} fill={C[2]} stroke={C[3]} strokeWidth={4} /><circle cx={120} cy={-66} r={14} fill={v % 2 ? '#c9502c' : '#4a7a7a'} /><circle cx={120} cy={-66} r={6} fill={C[3]} /><circle cx={115} cy={-71} r={4} fill="#fff" />{R(6, (i) => <circle key={i} cx={178 - i * 12} cy={-130 + i * 26} r={5.5} fill={C[2]} />)}</g>)}<ellipse cy={30} rx={13} ry={54} fill={C[3]} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-10 ${16 + i * 15}h20`} stroke={C[1]} strokeWidth={5} />)}<circle cy={-28} r={13} fill={C[1]} stroke={C[3]} strokeWidth={4} /><path d="M-5 -38Q-26 -70 -50 -76M5 -38Q26 -70 50 -76" stroke={C[3]} strokeWidth={5} fill="none" strokeLinecap="round" /></g>; };
  const RG: [number, number, number, number, number, number][] = [[18, 1090, 1.34, 0, 1, 0.75], [18, 800, 1.08, 1, -1, 0.5], [12, 530, 1.06, 2, 1, 0.25], [6, 262, 1.06, 3, -1, 0]];
  return (
    <Sv bg="#f2d3b4">
      <defs><G id="b" r c={['#fff3df', '#f2cba6 1 .5', '#b87a52']} u="0.5 0.5 0.62" /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <g transform="translate(960 540)">{R(36, (i) => <path key={i} d="M0 0L-52 -1300H52Z" fill={i % 2 ? '#fff6e6' : '#d99a6c'} opacity={0.25} transform={`rotate(${i * 10 + t * 20})`} />)}
        {RG.map(([n, q, s, v, d, p], k) => <g key={k} transform={`rotate(${d * t * 360 / n * (n === 6 ? 1 : 2)})`}><circle r={q + 150 * s} fill="none" stroke="#7a4a2c" strokeWidth={4} strokeDasharray="4 17" strokeLinecap="round" opacity={0.7} />{R(n, (i) => <g key={i} transform={`rotate(${i * 360 / n}) translate(0 ${-q}) scale(${s})`}><M v={v} o={0.42 + 0.58 * (0.5 + 0.5 * Math.cos(TAU * (3 * t - p)))} /></g>)}{R(n, (i) => <g key={`d${i}`} transform={`rotate(${(i + 0.5) * 360 / n}) translate(0 ${-q - 90 * s})`}><path d="M0 -30C17 -10 17 10 0 30C-17 10 -17 -10 0 -30Z" fill="#c9502c" stroke="#fff0d9" strokeWidth={4} /></g>)}</g>)}
        <g transform={`rotate(${t * 60})`}>{R(12, (i) => <path key={i} d="M0 0C24 -30 24 -70 0 -100C-24 -70 -24 -30 0 0Z" fill={i % 2 ? '#7a4a2c' : '#f2b48a'} stroke="#2c1a10" strokeWidth={4} transform={`rotate(${i * 30})`} />)}<circle r={30} fill="#fff0d9" stroke="#2c1a10" strokeWidth={5} /><circle r={13 + 3 * wave(t, 3)} fill="#c9502c" /></g></g>
    </Sv>
  );
};
