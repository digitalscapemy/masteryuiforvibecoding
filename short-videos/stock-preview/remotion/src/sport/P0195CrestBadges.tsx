import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Lapan lencana berbalik bergilir (lebar ikut kosinus), depan bermotif, belakang kosong; kilau logam menyapu. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const SD = 'M0 -150Q70 -126 124 -140Q140 20 96 86Q60 136 0 166Q-60 136 -96 86Q-140 20 -124 -140Q-70 -126 0 -150Z';
const Mo: React.FC<{k: number}> = ({k}) => k === 0 ? <g><path d="M-8 84V-88H6V84Z" fill="#fffaf0" /><path d="M6 -88L82 -58L6 -26Z" fill="#e0503a" /><ellipse cx={0} cy={86} rx={58} ry={11} fill="#7fd08a" /></g> : k === 1 ? <g>{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * 34})`}><path d="M0 96V-82" stroke="#f0c45a" strokeWidth={11} /><path d={`M-6 -76H6L${s * 42} -100Q${s * 50} -72 ${s * 26} -62Z`} fill="#fffaf0" /></g>)}<circle cy={6} r={25} fill="#fffaf0" stroke="#f0c45a" strokeWidth={6} /></g> : k === 2 ? <g><circle r={74} fill="#fffaf0" stroke="#f0c45a" strokeWidth={8} /><path d={dimples(66, 0.4, 0.2, 80)} fill="#a9b9cc" /></g> : <g><path d="M0 -96L54 -20H28L66 44H14V84H-14V44H-66L-28 -20H-54Z" fill="#7fd08a" stroke="#f0c45a" strokeWidth={7} strokeLinejoin="round" /></g>;

export const P0195CrestBadges: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#14233f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.45} r={0.85} c={['#2c4a78', '#1a2f54', '#0c1830']} /><LG id="g" x={1} c={['#fff3c0', '#e0ac3c', '#8a5a14', '#ffe08a']} /><LG id="s" x={1} y={0} c={['#ffffff00', '#ffffffbb', '#ffffff00']} /><clipPath id="c"><path d={SD} /></clipPath><pattern id="f" width={26} height={26} patternUnits="userSpaceOnUse"><path d="M0 13L13 0L26 13L13 26Z" fill="none" stroke="#fff" strokeWidth={1.500} opacity={0.05} /></pattern></defs><rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#f)" /><rect x={50} y={46} width={1820} height={988} rx={30} fill="none" stroke="url(#g)" strokeWidth={9} /><rect x={72} y={68} width={1776} height={944} rx={20} fill="none" stroke="#e0ac3c" strokeWidth={2.500} opacity={0.7} />
        {A(8, (i) => { const x = 330 + (i % 4) * 420, y = 310 + Math.floor(i / 4) * 460, u = fr(t - (i % 4) * 0.07 - Math.floor(i / 4) * 0.1 + 0.3), a = Math.PI * (ss(0.3, 0.45, u) + ss(0.8, 0.95, u)), co = Math.cos(a), w = Math.sign(co) * Math.max(0.03, Math.abs(co)), f = co >= 0, col = ['#1f6a4c', '#8f2a30', '#26508f', '#3a2f6a'][(i + Math.floor(i / 4)) % 4], sw = -400 + 900 * fr(t * 2 + i * 0.12); return <g key={i} transform={`translate(${x} ${y})`}><path d={SD} fill="#000" opacity={0.35} transform={`translate(14 20) scale(${Math.abs(w) * 1.16} 1.16)`} /><path d={SD} fill="#8a5a14" transform={`translate(${Math.sin(a) * 9} 0) scale(${w * 1.16} 1.16)`} /><g transform={`scale(${Math.abs(w) * 1.16} 1.16)`}><path d={SD} fill="url(#g)" /><path d={SD} fill={f ? col : '#f4ecd8'} transform="scale(0.9)" /><path d={SD} fill="none" stroke={f ? '#ffffff55' : '#c9a050'} strokeWidth={3} transform="scale(0.83)" />{f ? <g><path d="M-96 -96Q0 -70 96 -96" stroke="#f0c45a" strokeWidth={0} fill="none" /><Mo k={i % 4} /></g> : <path d="M-70 -96H70M-50 116H50" stroke="#c9a050" strokeWidth={4} />}<g clipPath="url(#c)"><path d={`M${sw} -180h60l-80 360h-60Z`} fill="url(#s)" opacity={0.65} /></g></g><path d={`M${-74} 222H74L62 244L74 266H-74L-62 244Z`} fill="url(#g)" opacity={0.9} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
