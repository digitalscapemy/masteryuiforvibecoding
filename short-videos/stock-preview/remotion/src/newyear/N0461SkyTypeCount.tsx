import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {BM, cl, ez, fr, LG, lerp, Svg} from './N0401Kit';

/** Lima pesawat sebaris menitik kepul: jalur 7 baris × 41 lajur "3 2 1" kecil lalu "2028" besar; kepul membesar dan pudar. */
const col = (s: string) => [...s].flatMap((c) => c === ' ' ? [0, 0, 0] : [0, 1, 2, 3, 4, 5].map((i) => i < 5 ? BM[c].reduce((a, r, j) => a + (r[i] === '1' ? 1 << j : 0), 0) : 0));
const A = col('3 2 1'), B = col('2028'), NO = (() => { const r = mulberry32(9); return Array.from({length: 400}, () => [r(), r(), r()]); })();
export const N0461SkyTypeCount: React.FC = () => {
  const t = fr(useT() + 0.72);
  const pass = (c: number[], t0: number, t1: number, x0: number, dx: number, y0: number, dy: number, life: number, k: string) => { const px = lerp(x0 - 500, 2500, (t - t0) / (t1 - t0)), sp = 3000 / (t1 - t0), on = t > t0 && t < t1; return <g key={k}>{c.flatMap((m, i) => Array.from({length: 7}, (_, j) => { if (!(m & (1 << j))) return null; const x = x0 + i * dx, tb = t0 + (x - x0 + 560) / sp, a = (t - tb) / life, n = NO[(i * 7 + j) % 400]; if (a <= 0 || a >= 1) return null; const r = dx * 0.5 * (0.55 + 0.5 * ez(a, 0, 0.12) + 0.25 * a), o = Math.min(1, a * 14) * (1 - ez(a, 0.72, 1)); return <g key={`${i}${j}`} transform={`translate(${x + 26 * a + 3 * wave(t, 2, n[0])} ${y0 + j * dy - 8 * a})`} opacity={o}><circle r={r} fill="#dbe9f4" cx={3} cy={6} /><circle r={r * 0.92} fill="#fff" /><circle cx={-r * 0.4} cy={r * 0.1} r={r * 0.6} fill="#fff" /><circle cx={r * 0.45} cy={-r * 0.1} r={r * 0.55} fill="#f6fbff" /></g>; }))}
    {on && Array.from({length: 7}, (_, j) => <g key={j} transform={`translate(${px + (j % 2) * 26} ${y0 + j * dy + 3 * wave(t, 9, j * 0.2)}) scale(${dy / 52})`}><path d="M-46 4L-64 -20H-52L-34 0Z" fill="#c8342a" /><path d="M-52 4Q-20 -12 22 -10Q44 -8 46 2Q40 14 0 14Q-34 14 -52 4Z" fill="#f2b632" stroke="#7a3a10" strokeWidth={2} /><path d="M-8 2L-26 26H-8L18 4Z" fill="#c8342a" stroke="#7a1a12" strokeWidth={2} /><path d="M2 -10Q10 -20 22 -10Z" fill="#8fd0ea" /><ellipse cx={49} cy={2} rx={2.5} ry={17} fill="#fff" opacity={0.7} /></g>)}</g>; };
  return (
    <Svg bg="#3fa0dc">
      <defs><LG i="s" s={['#1d78c4', '#58b4e6@0.6', '#c4e8f4']} /><LG i="h" s={['#5fae6b', '#2f7d4a']} /></defs>
      <rect width={1920} height={1080} fill="url(#s)" /><g transform={`translate(1660 190) rotate(${30 * t})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-10 -118L0 -168L10 -118Z" fill="#ffe27a" transform={`rotate(${i * 30})`} />)}<circle r={96} fill="#ffe27a" /><circle r={78} fill="#fff3b8" /></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${fr(t + i * 0.37) * 2700 - 380} ${760 + i * 54}) scale(${1.5 - i * 0.3})`} fill="#fff" opacity={0.75}><ellipse rx={180} ry={34} /><ellipse cx={-60} cy={-26} rx={80} ry={44} /><ellipse cx={50} cy={-34} rx={100} ry={54} /></g>)}
      {pass(A, 0.0, 0.3, 470, 44, 120, 44, 0.36, 'a')}{pass(B, 0.28, 0.66, 260, 62, 220, 62, 0.58, 'b')}
      <path d="M0 960Q300 860 620 930T1200 900T1920 950V1080H0Z" fill="url(#h)" /><path d="M0 1030Q500 960 1000 1020T1920 1010V1080H0Z" fill="#8fc46a" />{Array.from({length: 15}, (_, i) => <g key={i} transform={`translate(${60 + i * 132} ${985 + (i % 3) * 18}) scale(${0.7 + (i % 4) * 0.14})`}><rect x={-4} y={-20} width={8} height={30} fill="#6b4229" /><circle cy={-44} r={32} fill={i % 2 ? '#3f8f52' : '#2f7a46'} /><circle cx={-10} cy={-54} r={15} fill="#fff" opacity={0.15} /></g>)}
      <g transform="translate(1500 950)"><rect x={-60} y={-60} width={120} height={70} fill="#f6ecd2" /><path d="M-74 -56L0 -112L74 -56Z" fill="#c8342a" /><rect x={-14} y={-30} width={28} height={40} fill="#6b4229" /><path d={`M70 -110V10M70 -108Q${100 + 6 * wave(t, 5)} ${-116 + 5 * wave(t, 5)} 130 -102L128 -84Q100 -94 70 -84Z`} stroke="#4a3226" strokeWidth={4} fill="#ff8a2a" /></g>{0 * cl(0) * TAU}
    </Svg>
  );
};
