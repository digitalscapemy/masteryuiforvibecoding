import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Satu garis: laluan berliku memanjang di dalam daun dengan hujung ulat, kemudian pudar dari pangkal. */
const LP = (u: number) => { const a = u * TAU * 5.2, y = mix(-330, 360, u), w = 250 * Math.sin(Math.PI * Math.min(0.96, (y + 480) / 950)) ** 0.8; return [Math.sin(a) * w * (0.66 + 0.1 * Math.sin(a * 0.37)), y - 12 * Math.sin(a * 2)]; }, PS = R(700, (i) => LP(i / 699));
export const G0761LeafMinerTrail: React.FC = () => {
  const t = useT();
  const q0 = fr(t + 0.5), hd = ss(0.02, 0.66, q0), tl = ss(0.62, 0.98, q0), i1 = Math.max(2, Math.floor(hd * 699)), i0 = Math.min(i1 - 1, Math.floor(tl * 699)), seg = PS.slice(i0, i1 + 1), h = PS[i1], hb = PS[Math.max(0, i1 - 6)], an = Math.atan2(h[1] - hb[1], h[0] - hb[0]) * 57.3, op = Math.min(1, q0 * 14, (1 - q0) * 20);
  return (
    <Sv bg="#f4f9ee">
      <defs><G id="lf" c={['#7fcf6a', '#3f9f52 1 .5', '#23744a']} /><G id="b" r c={['#ffffff', '#eef6e4 1 .6', '#d3e8c4']} u="0.38 0.45 0.9" /><G id="sh" r c={['#3f6a3a .3', '#3f6a3a 0']} /><clipPath id="l"><path d="M0 -480C190 -410 330 -190 320 50C310 280 150 420 0 480C-150 420 -310 280 -320 50C-330 -190 -190 -410 0 -480Z" /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={740} cy={600} rx={520} ry={470} fill="url(#sh)" />
      <g transform={`translate(680 540) rotate(${24 + 1.6 * wave(t, 1)})`}>
        <path d={`M0 470Q-10 560 ${40 + 9 * wave(t, 1)} 660`} stroke="#3f8f4a" strokeWidth={21} fill="none" strokeLinecap="round" />
        <path d="M0 -480C190 -410 330 -190 320 50C310 280 150 420 0 480C-150 420 -310 280 -320 50C-330 -190 -190 -410 0 -480Z" fill="url(#lf)" /><g clipPath="url(#l)"><path d="M0 -480V480H-400V-480Z" fill="#fff" opacity={0.1} /><path d={`M${-700 + 1400 * fr(t * 2)} -500h170l-240 1000h-170z`} fill="#fff" opacity={0.1} />{R(9, (i) => [-1, 1].map((s) => <path key={`${i}${s}`} d={`M0 ${-330 + i * 92}Q${s * 170} ${-370 + i * 92} ${s * 340} ${-500 + i * 92}`} stroke="#c9f0b4" strokeWidth={6} fill="none" opacity={0.55} />))}{R(120, (i) => <circle key={i} cx={-310 + ((i * 197) % 620)} cy={-460 + ((i * 311) % 920)} r={4 + (i % 3)} fill="#1f6a42" opacity={0.18} />)}</g><path d="M0 -480V480" stroke="#d9f7c4" strokeWidth={12} strokeLinecap="round" />
        <g opacity={op}><path d={pa(seg, '')} stroke="#1a5c38" strokeWidth={42} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.35} transform="translate(5 7)" /><path d={pa(seg, '')} stroke="#f7ffe9" strokeWidth={33} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={pa(seg, '')} stroke="#a3b87a" strokeWidth={8} strokeDasharray="6 15" fill="none" strokeLinecap="round" />
          <g transform={`translate(${h[0]} ${h[1]}) rotate(${an})`}><path d={`M-58 0C-58 ${-17 - 3 * wave(t, 12)} 14 ${-21 - 3 * wave(t, 12, 0.5)} 21 0C14 ${21 + 3 * wave(t, 12, 0.5)} -58 ${17 + 3 * wave(t, 12)} -58 0Z`} fill="#ffd23c" stroke="#c98a10" strokeWidth={5} />{[-40, -24, -8].map((x) => <path key={x} d={`M${x} -14q6 14 0 28`} stroke="#c98a10" strokeWidth={3.5} fill="none" />)}<circle cx={10} cy={0} r={8} fill="#6f3a10" /></g></g>
      </g>
    </Sv>
  );
};
