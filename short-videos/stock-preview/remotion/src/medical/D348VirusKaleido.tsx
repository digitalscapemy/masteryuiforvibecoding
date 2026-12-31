import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaleidoskop: gelang virus, antibodi dan sel mekar keluar; setiap gelang simetri berputar tepat satu sudut simetri. */
const CX = 960, CY = 540, r = mulberry32(348);
const RG = [{n: 8, d: 0, k: 'v', s: 92, c: '#ff3f9e'}, {n: 8, d: 190, k: 'y', s: 1.25, c: '#ffd24a'}, {n: 8, d: 300, k: 'v', s: 50, c: '#2fd6e6'}, {n: 16, d: 412, k: 'p', s: 1, c: '#ff7ac0'}, {n: 16, d: 520, k: 'v', s: 44, c: '#ffd24a'}, {n: 16, d: 640, k: 'y', s: 1.3, c: '#2fd6e6'}, {n: 16, d: 780, k: 'v', s: 66, c: '#ff3f9e'}, {n: 16, d: 920, k: 'p', s: 1.9, c: '#ffd24a'}, {n: 32, d: 1060, k: 'v', s: 46, c: '#2fd6e6'}];
const DOT = Array.from({length: 26}, () => ({a: r() * 0.5, d: 80 + r() * 1000, s: 3 + r() * 9, p: r(), c: ['#fff', '#ffd24a', '#2fd6e6'][Math.floor(r() * 3)]}));
const V: React.FC<{s: number; c: string; t: number; p: number}> = ({s, c, t, p}) => (<g>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M0 ${-s * 0.9}V${-s * (1.38 + 0.12 * wave(t, 3, p + (i % 2) * 0.5))}`} stroke={c} strokeWidth={s * 0.13} /><circle cy={-s * (1.44 + 0.12 * wave(t, 3, p + (i % 2) * 0.5))} r={s * 0.17} fill="#fff" stroke={c} strokeWidth={s * 0.07} /></g>)}<circle r={s} fill={c} /><circle r={s * 0.76} fill="#2a0c4a" />{Array.from({length: 6}, (_, i) => <path key={i} d={`M0 ${-s * 0.12}Q${s * 0.34} ${-s * 0.4} 0 ${-s * 0.66}Q${-s * 0.34} ${-s * 0.4} 0 ${-s * 0.12}`} transform={`rotate(${i * 60 + t * 60})`} fill={c} opacity={0.9} />)}<circle r={s * 0.16} fill="#fff" /></g>);

export const D348VirusKaleido: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1150}><stop offset="0" stopColor="#7a1f8f" /><stop offset="0.4" stopColor="#3a1270" /><stop offset="1" stopColor="#12062e" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />
      <g transform={`translate(${CX} ${CY})`}>
        {Array.from({length: 16}, (_, i) => <path key={i} d="M0 0L-120 -1200H120Z" transform={`rotate(${i * 22.5 + t * 22.5})`} fill={i % 2 ? '#a82fae' : '#3f1f9a'} opacity={0} />)}
        {Array.from({length: 16}, (_, i) => <path key={i} d="M0 0C-70 -300 -190 -700 0 -1180C190 -700 70 -300 0 0Z" transform={`rotate(${i * 22.5 - t * 22.5})`} fill="none" stroke="#c86bff" strokeWidth={5} opacity={0.35} />)}
        {[250, 360, 466, 585, 712, 852, 990].map((R, i) => <circle key={i} r={R + 9 * wave(t, 2, i * 0.13)} fill="none" stroke={['#2fd6e6', '#ff7ac0', '#ffd24a'][i % 3]} strokeWidth={4} strokeDasharray={`${(TAU * R) / 96} ${(TAU * R) / 96}`} opacity={0.5} />)}
        {DOT.map((d, i) => { const a = (d.a * 45 + (i % 2 ? 1 : -1) * 6 * wave(t, 1, d.p)), R = d.d + 24 * wave(t, 2, d.p); return Array.from({length: 8}, (_, k) => [1, -1].map((m) => <circle key={`${i}${k}${m}`} cx={Math.cos(((k * 45 + m * a) * Math.PI) / 180) * R} cy={Math.sin(((k * 45 + m * a) * Math.PI) / 180) * R} r={d.s * (0.8 + 0.4 * wave(t, 3, d.p))} fill={d.c} opacity={0.85} />)); })}
        {RG.slice().reverse().map((g, j) => { const q = RG.length - 1 - j, dir = q % 2 ? -1 : 1; if (g.d === 0) return <g key={q} transform={`rotate(${t * 30})`}><V s={g.s * (1 + 0.05 * wave(t, 2))} c={g.c} t={t} p={0} /></g>;
          return <g key={q} transform={`rotate(${dir * (t * 360) / g.n + (q % 3) * (180 / g.n)})`}>{Array.from({length: g.n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / g.n}) translate(0 ${-(g.d + 14 * wave(t, 2, -q * 0.12))})`}>{g.k === 'v' ? <V s={g.s} c={g.c} t={t} p={q * 0.17} /> : g.k === 'y' ? <g transform={`scale(${g.s * (1 + 0.08 * wave(t, 2, q * 0.2))})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M0 34V2L-24 -26M0 2L24 -26" stroke="#2a0c4a" strokeWidth={20} /><path d="M0 34V2L-24 -26M0 2L24 -26" stroke={g.c} strokeWidth={12} /><path d="M-10 -16L-26 -34M10 -16L26 -34" stroke="#fff" strokeWidth={5} /></g> : <g transform={`scale(${g.s})`}><path d="M0 40C-44 6 -34 -40 0 -58C34 -40 44 6 0 40Z" fill={g.c} /><path d="M0 24C-22 4 -18 -24 0 -38C18 -24 22 4 0 24Z" fill="#2a0c4a" /><circle cy={-6} r={9} fill="#fff" /></g>}</g>)}</g>; })}
      </g>
    </svg>
  );
};
